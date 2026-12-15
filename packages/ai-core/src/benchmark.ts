import type { BenchmarkCase, ConceptRecord } from "@ewc/content-schema";
import { answerQuestion, type GuideAnswer } from "./compose";
import { buildIndex } from "./retrieval";

export interface BenchmarkCaseResult {
  case: BenchmarkCase;
  answer: GuideAnswer;
  passed: boolean;
  reasons: string[];
}

export interface BenchmarkReport {
  total: number;
  passed: number;
  results: BenchmarkCaseResult[];
}

/**
 * Internal smoke suite for the grounding pipeline.
 *
 * It is NOT a scholarly evaluation of interpretative quality. It checks that
 * answerable questions retrieve the intended records with intact citations, and
 * that unsupported, ranking or absurd questions abstain.
 */
export function runBenchmark(
  cases: BenchmarkCase[],
  concepts: ConceptRecord[],
  corpusVersion = "0.1.0",
  corpusUpdated = "2026-12-15",
): BenchmarkReport {
  const index = buildIndex(concepts);
  const results = cases.map((testCase) => {
    const answer = answerQuestion(testCase.question, concepts, {
      locale: testCase.locale,
      level: "study",
      index,
      corpusVersion,
      corpusUpdated,
    });
    const reasons: string[] = [];

    if (testCase.should_abstain) {
      if (answer.status !== "abstain") {
        reasons.push("expected abstention but received an answer");
      }
    } else {
      if (answer.status !== "answer") {
        reasons.push(
          `expected an answer but abstained (${answer.reason ?? "unknown"})`,
        );
      }
      const conceptIds = new Set(answer.concepts.map((concept) => concept.id));
      for (const expected of testCase.expected_concepts) {
        if (!conceptIds.has(expected)) reasons.push(`missing concept ${expected}`);
      }
      if (answer.citations.length === 0) reasons.push("answer has no citations");
      for (const citation of answer.citations) {
        if (!testCase.expected_citation_concepts.includes(citation.concept_id)) {
          reasons.push(`unexpected citation from ${citation.concept_id}`);
        }
      }
    }

    for (const citation of answer.citations) {
      const concept = concepts.find((item) => item.id === citation.concept_id);
      const exists = concept?.source_references.some(
        (source) => source.id === citation.source_id,
      );
      if (!exists) reasons.push(`dangling citation ${citation.source_id}`);
    }

    return {
      case: testCase,
      answer,
      passed: reasons.length === 0,
      reasons: [...new Set(reasons)],
    };
  });

  return {
    total: results.length,
    passed: results.filter((result) => result.passed).length,
    results,
  };
}
