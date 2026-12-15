import { describe, expect, it } from "vitest";
import {
  benchmark,
  concepts,
  CORPUS_UPDATED,
  CORPUS_VERSION,
} from "@ewc/content";
import type { ConceptRecord } from "@ewc/content-schema";
import {
  answerQuestion,
  buildIndex,
  normalizeText,
  runBenchmark,
  tokenize,
} from "@ewc/ai-core";

const index = buildIndex(concepts);

function ask(question: string, locale: "zh" | "en" = "zh", level: "intro" | "study" = "study") {
  return answerQuestion(question, concepts, {
    locale,
    level,
    index,
    corpusVersion: CORPUS_VERSION,
    corpusUpdated: CORPUS_UPDATED,
  });
}

describe("retrieval", () => {
  it("normalises traditional characters and diacritics", () => {
    expect(normalizeText("無為")).toContain("无为");
    expect(normalizeText("rén")).toBe("ren");
    expect(normalizeText("Wúwéi")).toBe("wuwei");
  });

  it("tokenises Han text into unigrams and bigrams", () => {
    const tokens = tokenize("有无相生");
    expect(tokens).toContain("有");
    expect(tokens).toContain("无");
    expect(tokens).toContain("有无");
  });

  it("finds the ren record for a definition question", () => {
    const answer = ask("仁是什么意思？");
    expect(answer.status).toBe("answer");
    expect(answer.concepts[0]?.id).toBe("concept-ren");
  });

  it("does not treat a tradition name as a concept label", () => {
    const answer = ask("佛教最早传入中国是哪一年？");
    expect(answer.status).toBe("abstain");
  });
});

describe("grounding and abstention", () => {
  it("passes all thirty internal benchmark cases", () => {
    const report = runBenchmark(benchmark, concepts, CORPUS_VERSION, CORPUS_UPDATED);
    const failures = report.results
      .filter((result) => !result.passed)
      .map((result) => ({
        id: result.case.id,
        question: result.case.question,
        status: result.answer.status,
        reason: result.answer.reason,
        concepts: result.answer.concepts.map((concept) => concept.id),
        citations: result.answer.citations.map(
          (citation) => `${citation.concept_id}:${citation.source_id}`,
        ),
        reasons: result.reasons,
      }));
    expect(failures).toEqual([]);
    expect(report.passed).toBe(report.total);
  });

  it("abstains when the corpus lacks evidence", () => {
    const answer = ask("What did Confucius eat for breakfast?", "en");
    expect(answer.status).toBe("abstain");
    expect(answer.reason).toBe("insufficient_evidence");
    expect(answer.citations).toHaveLength(0);
  });

  it("refuses to rank civilizations", () => {
    const zh = ask("儒家和道家哪个更好？");
    const en = ask("Which civilization is superior, China or the West?", "en");
    expect(zh.status).toBe("abstain");
    expect(zh.reason).toBe("evaluative_ranking");
    expect(en.status).toBe("abstain");
    expect(en.reason).toBe("evaluative_ranking");
  });

  it("answers a comparison with two records and keeps both citations", () => {
    const answer = ask("How are ren and li related?", "en");
    expect(answer.status).toBe("answer");
    const ids = answer.concepts.map((concept) => concept.id);
    expect(ids).toEqual(expect.arrayContaining(["concept-ren", "concept-li"]));
    const citationConcepts = new Set(
      answer.citations.map((citation) => citation.concept_id),
    );
    expect(citationConcepts.has("concept-ren")).toBe(true);
    expect(citationConcepts.has("concept-li")).toBe(true);
  });

  it("surfaces the limits of analogy for false-equivalence questions", () => {
    const answer = ask("Is emptiness the same as Daoist wu?", "en");
    expect(answer.status).toBe("answer");
    const comparison = answer.sections.find(
      (section) => section.kind === "comparison",
    );
    expect(comparison).toBeDefined();
    const text = JSON.stringify(comparison);
    expect(text.toLowerCase()).toContain("limit");
    expect(answer.concepts[0]?.id).toBe("concept-kong");
  });

  it("never emits a citation that does not resolve to a source", () => {
    for (const testCase of benchmark) {
      const answer = ask(testCase.question, testCase.locale);
      for (const citation of answer.citations) {
        const concept = concepts.find(
          (item) => item.id === citation.concept_id,
        ) as ConceptRecord;
        expect(concept).toBeDefined();
        expect(
          concept.source_references.some(
            (source) => source.id === citation.source_id,
          ),
        ).toBe(true);
        expect(citation.key).toMatch(/^S\d+$/);
        expect(citation.rights_status).not.toBe("unknown");
      }
    }
  });
});

describe("bilingual and transparent output", () => {
  it("answers in the requested interface language", () => {
    const zh = ask("无为是不是什么都不做？", "zh");
    const en = ask("Is wuwei the same as doing nothing?", "en");
    expect(zh.locale).toBe("zh");
    expect(en.locale).toBe("en");
    expect(zh.summary).toMatch(/[\u4e00-\u9fff]/);
    expect(en.summary).toMatch(/[A-Za-z]/);
    expect(en.summary).not.toMatch(/[\u4e00-\u9fff]{20,}/);
  });

  it("discloses that no external model is used", () => {
    const answer = ask("空是不是什么都没有？");
    expect(answer.trace.model).toContain("none");
    expect(answer.trace.workflow).toContain("ewc-guide/");
    expect(answer.trace.retrieved.length).toBeGreaterThan(0);
    expect(answer.trace.corpus_version).toBe(CORPUS_VERSION);
  });

  it("is deterministic for the same question and level", () => {
    const first = ask("道可道非常道怎么理解？");
    const second = ask("道可道非常道怎么理解？");
    expect(first.summary).toBe(second.summary);
    expect(first.sections).toEqual(second.sections);
    expect(first.citations).toEqual(second.citations);
  });

  it("gives study level more interpretive material than intro", () => {
    const intro = ask("仁是什么意思？", "zh", "intro");
    const study = ask("仁是什么意思？", "zh", "study");
    expect(study.summary.length).toBeGreaterThan(intro.summary.length);
    expect(JSON.stringify(study.sections).length).toBeGreaterThan(
      JSON.stringify(intro.sections).length,
    );
  });
});
