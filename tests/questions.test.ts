import { describe, expect, it } from "vitest";
import { concepts, getHumanQuestion, humanQuestions } from "@ewc/content";
import {
  adjacentQuestions,
  questionConceptCount,
  questionSources,
  questionTraditions,
  resolveQuestionSections,
} from "../apps/web/src/lib/questions";
import { buildSearchIndex } from "../apps/web/src/lib/search";

const byConcept = new Map(concepts.map((concept) => [concept.id, concept]));

describe("human questions", () => {
  it("publishes three readings with unique ids, slugs and sequential numbers", () => {
    expect(humanQuestions).toHaveLength(3);
    expect(new Set(humanQuestions.map((question) => question.id)).size).toBe(3);
    expect(new Set(humanQuestions.map((question) => question.slug)).size).toBe(3);
    expect(humanQuestions.map((question) => question.number)).toEqual([1, 2, 3]);
    for (const question of humanQuestions) {
      expect(getHumanQuestion(question.slug)?.id).toBe(question.id);
    }
    expect(getHumanQuestion("does-not-exist")).toBeUndefined();
  });

  it("resolves every section to an existing concept and one of its passages", () => {
    for (const question of humanQuestions) {
      expect(question.sections.length).toBeGreaterThanOrEqual(3);
      for (const section of question.sections) {
        const concept = byConcept.get(section.concept_id);
        expect(concept, `${question.id}/${section.id} concept`).toBeDefined();
        const passage = concept?.passages?.find(
          (item) => item.id === section.passage_id,
        );
        expect(passage, `${question.id}/${section.id} passage`).toBeDefined();
        expect(
          concept?.source_references.some(
            (source) => source.id === passage?.source_reference_id,
          ),
          `${question.id}/${section.id} passage source`,
        ).toBe(true);
      }
    }
  });

  it("keeps every bilingual field complete and the prose arrays aligned", () => {
    for (const question of humanQuestions) {
      expect(question.question_zh).toBeTruthy();
      expect(question.question_en).toBeTruthy();
      expect(question.standfirst_zh).toBeTruthy();
      expect(question.standfirst_en).toBeTruthy();
      expect(question.scene_zh.length).toBe(question.scene_en.length);
      expect(question.reading_minutes).toBeGreaterThanOrEqual(4);
      expect(question.reading_minutes).toBeLessThanOrEqual(8);
      expect(question.distinction.items.length).toBeGreaterThanOrEqual(3);
      expect(question.editorial.limitations_zh.length).toBe(
        question.editorial.limitations_en.length,
      );

      for (const section of question.sections) {
        expect(section.body_zh.length).toBe(section.body_en.length);
        expect(section.body_zh.length).toBeGreaterThan(0);
        expect(section.heading_zh).toBeTruthy();
        expect(section.heading_en).toBeTruthy();
        expect(section.takeaway_zh).toBeTruthy();
        expect(section.takeaway_en).toBeTruthy();
        expect(section.not_zh).toBeTruthy();
        expect(section.not_en).toBeTruthy();
      }
    }
  });

  it("draws each reading from at least two traditions and distinct concepts", () => {
    for (const question of humanQuestions) {
      expect(questionTraditions(question).length).toBeGreaterThanOrEqual(2);
      expect(questionConceptCount(question)).toBeGreaterThanOrEqual(3);
    }
  });

  it("inherits the source ledger and marks the directly quoted sources", () => {
    for (const question of humanQuestions) {
      const sources = questionSources(question);
      expect(sources.length).toBeGreaterThan(0);
      const primary = sources.filter((source) => source.primary);
      expect(primary.length).toBeGreaterThanOrEqual(question.sections.length);
      for (const source of primary) {
        expect(source.concept.source_references).toContain(source.source);
      }
    }
  });

  it("stays at L1 and does not claim specialist review", () => {
    for (const question of humanQuestions) {
      expect(question.editorial.review_level).toBe(1);
      expect(question.editorial.status).toBe("under_review");
      expect(question.editorial.limitations_zh.length).toBeGreaterThan(0);
      expect(question.editorial.limitations_en.length).toBeGreaterThan(0);
    }
  });

  it("has a previous/next chain with open ends", () => {
    expect(adjacentQuestions(humanQuestions[0]!).previous).toBeUndefined();
    expect(adjacentQuestions(humanQuestions[0]!).next?.number).toBe(2);
    expect(adjacentQuestions(humanQuestions[1]!).previous?.number).toBe(1);
    expect(adjacentQuestions(humanQuestions[2]!).next).toBeUndefined();
  });

  it("appears in the bilingual search index", () => {
    for (const locale of ["zh", "en"] as const) {
      const questions = buildSearchIndex(locale).filter(
        (item) => item.kind === "question",
      );
      expect(questions).toHaveLength(3);
      for (const question of questions) {
        expect(question.href).toContain(`/${locale}/questions/`);
      }
    }
  });

  it("does not contain empty render arrays or missing section labels", () => {
    for (const question of humanQuestions) {
      for (const section of resolveQuestionSections(question)) {
        expect(section.section.label_zh).toBeTruthy();
        expect(section.section.label_en).toBeTruthy();
        expect(section.section.body_zh.join("").trim().length).toBeGreaterThan(20);
        expect(section.section.body_en.join("").trim().length).toBeGreaterThan(20);
      }
    }
  });
});
