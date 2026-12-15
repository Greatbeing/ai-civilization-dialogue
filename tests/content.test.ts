import { readFileSync } from "node:fs";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { describe, expect, it } from "vitest";
import {
  benchmark,
  concepts,
  dialogueSeeds,
  learningPaths,
} from "@ewc/content";
import type { ConceptRecord } from "@ewc/content-schema";

const schema = JSON.parse(
  readFileSync(
    join(process.cwd(), "packages/content-schema/concept.schema.json"),
    "utf8",
  ),
);

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

describe("concept schema", () => {
  it("accepts every pilot concept record", () => {
    for (const concept of concepts) {
      const valid = validate(concept);
      if (!valid) {
        throw new Error(
          `${concept.id}: ${JSON.stringify(validate.errors, null, 2)}`,
        );
      }
      expect(valid).toBe(true);
    }
  });

  it("holds twelve records across three traditions", () => {
    expect(concepts).toHaveLength(12);
    const traditions = new Set(concepts.map((concept) => concept.tradition.id));
    expect([...traditions].sort()).toEqual([
      "buddhist",
      "confucian",
      "daoist",
    ]);
    for (const tradition of traditions) {
      expect(
        concepts.filter((concept) => concept.tradition.id === tradition),
      ).toHaveLength(4);
    }
  });

  it("uses unique concept ids and source ids", () => {
    expect(new Set(concepts.map((concept) => concept.id)).size).toBe(
      concepts.length,
    );
    for (const concept of concepts) {
      const sourceIds = concept.source_references.map((source) => source.id);
      expect(new Set(sourceIds).size).toBe(sourceIds.length);
    }
  });
});

describe("provenance integrity", () => {
  const byId = new Map(concepts.map((concept) => [concept.id, concept]));

  it("resolves every source reference used by a passage", () => {
    for (const concept of concepts) {
      const sourceIds = new Set(
        concept.source_references.map((source) => source.id),
      );
      for (const passage of concept.passages ?? []) {
        expect(
          sourceIds.has(passage.source_reference_id),
          `${concept.id} passage ${passage.id}`,
        ).toBe(true);
      }
      for (const interpretation of concept.interpretations) {
        for (const sourceId of interpretation.source_reference_ids) {
          expect(
            sourceIds.has(sourceId),
            `${concept.id} interpretation ${interpretation.id}`,
          ).toBe(true);
        }
      }
      for (const comparison of concept.comparisons) {
        for (const sourceId of comparison.source_reference_ids) {
          expect(
            sourceIds.has(sourceId),
            `${concept.id} comparison ${comparison.id}`,
          ).toBe(true);
        }
        expect(comparison.limits_of_analogy.length).toBeGreaterThan(0);
      }
    }
  });

  it("resolves every concept relation target", () => {
    for (const concept of concepts) {
      for (const relation of concept.relations ?? []) {
        if (relation.target_concept_id) {
          expect(
            byId.has(relation.target_concept_id),
            `${concept.id} -> ${relation.target_concept_id}`,
          ).toBe(true);
        }
      }
    }
  });

  it("keeps rights metadata explicit and avoids uncleared quotations", () => {
    for (const concept of concepts) {
      expect(concept.rights.record_content_license).toBe("CC BY 4.0");
      expect(concept.rights.third_party_material_reviewed).toBe(true);
      for (const source of concept.source_references) {
        expect(source.rights_status).not.toBe("unknown");
        expect(source.supports.length).toBeGreaterThan(0);
      }
      for (const passage of concept.passages ?? []) {
        if (passage.translation_status === "licensed_translation") {
          expect(
            concept.source_references.every(
              (source) => source.rights_status !== "unknown",
            ),
          ).toBe(true);
        }
      }
    }
  });

  it("does not claim external review without named reviewers and a date", () => {
    for (const concept of concepts) {
      if (concept.editorial.review_level > 1) {
        expect(
          concept.editorial.reviewers?.length ?? 0,
          `${concept.id} reviewers`,
        ).toBeGreaterThan(0);
        expect(concept.editorial.last_reviewed_at, concept.id).toBeTruthy();
      }
    }
  });

  it("marks every record as a sourced draft with visible limitations", () => {
    for (const concept of concepts) {
      expect(concept.editorial.review_level).toBeLessThanOrEqual(2);
      expect(concept.editorial.limitations?.length ?? 0).toBeGreaterThan(0);
      expect(concept.scope_notes?.length ?? 0).toBeGreaterThan(0);
      expect(concept.questions?.length ?? 0).toBeGreaterThan(0);
    }
  });
});

describe("bilingual alignment", () => {
  it("keeps Chinese arrays aligned with their English originals", () => {
    for (const concept of concepts) {
      if (concept.scope_notes_zh) {
        expect(concept.scope_notes_zh).toHaveLength(
          concept.scope_notes?.length ?? 0,
        );
      }
      for (const comparison of concept.comparisons) {
        expect(comparison.compared_concept_zh, comparison.id).toBeTruthy();
        expect(comparison.comparison_question_zh, comparison.id).toBeTruthy();
        expect(comparison.similarities_zh).toHaveLength(
          comparison.similarities.length,
        );
        expect(comparison.differences_zh).toHaveLength(
          comparison.differences.length,
        );
        expect(comparison.limits_of_analogy_zh).toHaveLength(
          comparison.limits_of_analogy.length,
        );
      }
      expect(concept.rights.notes_zh, concept.id).toBeTruthy();
      for (const source of concept.source_references) {
        expect(source.supports_zh).toHaveLength(source.supports.length);
      }
      expect(concept.editorial.limitations_zh).toHaveLength(
        concept.editorial.limitations?.length ?? 0,
      );
    }
  });

  it("gives every interpretive claim and source label a Chinese counterpart", () => {
    for (const concept of concepts) {
      for (const interpretation of concept.interpretations) {
        expect(interpretation.claim_zh, interpretation.id).toBeTruthy();
        if (interpretation.author_or_school) {
          expect(interpretation.author_or_school_zh, interpretation.id).toBeTruthy();
        }
        if (interpretation.alternatives) {
          expect(interpretation.alternatives_zh).toHaveLength(
            interpretation.alternatives.length,
          );
        }
      }
    }
  });

  it("gives every passage a Chinese and English translation note", () => {
    for (const concept of concepts) {
      for (const passage of concept.passages ?? []) {
        expect(passage.translation_note_en?.trim(), passage.id).toBeTruthy();
        expect(passage.translation_note_zh?.trim(), passage.id).toBeTruthy();
      }
    }
  });
});

describe("learning paths", () => {
  it("references existing concepts and has valid comprehension checks", () => {
    const byId = new Map(concepts.map((concept) => [concept.id, concept]));
    expect(learningPaths.length).toBeGreaterThanOrEqual(3);
    for (const path of learningPaths) {
      expect(path.steps.length).toBeGreaterThanOrEqual(3);
      expect(path.editorial.limitations_zh).toHaveLength(
        path.editorial.limitations?.length ?? 0,
      );
      for (const step of path.steps) {
        expect(byId.has(step.concept_id), `${path.id} step ${step.id}`).toBe(
          true,
        );
      }
      for (const question of [path.before_question, path.after_question]) {
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(
          question.options.some((option) => option.id === question.answer_id),
          `${path.id} ${question.id}`,
        ).toBe(true);
      }
    }
  });

  it("covers each pilot tradition once", () => {
    expect(new Set(learningPaths.map((path) => path.tradition.id))).toEqual(
      new Set(["confucian", "daoist", "buddhist"]),
    );
  });
});

describe("dialogue seeds and benchmark", () => {
  it("references existing concepts in seed contributions", () => {
    const ids = new Set(concepts.map((concept) => concept.id));
    expect(dialogueSeeds.length).toBeGreaterThan(0);
    for (const contribution of dialogueSeeds) {
      expect(ids.has(contribution.concept_id)).toBe(true);
      expect(contribution.history.length).toBeGreaterThan(0);
    }
  });

  it("contains thirty benchmark cases with resolvable expectations", () => {
    const ids = new Set(concepts.map((concept) => concept.id));
    expect(benchmark).toHaveLength(30);
    for (const testCase of benchmark) {
      for (const id of [
        ...testCase.expected_concepts,
        ...testCase.expected_citation_concepts,
      ]) {
        expect(ids.has(id), `${testCase.id} -> ${id}`).toBe(true);
      }
    }
    expect(benchmark.filter((item) => item.should_abstain)).toHaveLength(7);
  });

  it("has no duplicate ids anywhere", () => {
    const conceptIds = concepts.map((concept) => concept.id);
    const pathIds = learningPaths.map((path) => path.id);
    const seedIds = dialogueSeeds.map((seed) => seed.id);
    const benchIds = benchmark.map((item) => item.id);
    for (const ids of [conceptIds, pathIds, seedIds, benchIds]) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
