import { describe, expect, it } from "vitest";
import { concepts } from "@ewc/content";
import {
  comparedLabel,
  comparisonEntries,
  comparisonQuestion,
  comparisonStats,
  comparisonTarget,
  comparisonText,
  getComparisonEntry,
} from "../apps/web/src/lib/comparisons";

describe("comparison room", () => {
  it("derives one dossier per embedded comparison, numbered in order", () => {
    const embedded = concepts.reduce((total, concept) => total + concept.comparisons.length, 0);
    expect(comparisonEntries).toHaveLength(embedded);
    expect(comparisonEntries.length).toBeGreaterThanOrEqual(12);
    expect(comparisonEntries.map((entry) => entry.ordinal)).toEqual(
      comparisonEntries.map((_, index) => index + 1),
    );
  });

  it("uses unique ids so every dossier has one route", () => {
    const ids = comparisonEntries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const entry of comparisonEntries) {
      expect(getComparisonEntry(entry.id)?.id).toBe(entry.id);
    }
    expect(getComparisonEntry("comp-does-not-exist")).toBeUndefined();
  });

  it("keeps at least one limit of analogy in both languages", () => {
    for (const entry of comparisonEntries) {
      expect(comparisonText(entry, "en").limits.length).toBeGreaterThanOrEqual(1);
      expect(comparisonText(entry, "zh").limits.length).toBe(comparisonText(entry, "en").limits.length);
      expect(comparisonText(entry, "zh").similarities.length).toBe(
        comparisonText(entry, "en").similarities.length,
      );
      expect(comparisonText(entry, "zh").differences.length).toBe(
        comparisonText(entry, "en").differences.length,
      );
    }
  });

  it("fills the Chinese fields with Chinese text rather than English fallback", () => {
    for (const entry of comparisonEntries) {
      expect(comparedLabel(entry, "zh")).toBe(entry.comparison.compared_concept_zh);
      expect(comparisonQuestion(entry, "zh")).toBe(entry.comparison.comparison_question_zh);
      for (const statement of comparisonText(entry, "zh").limits) {
        expect(statement).toMatch(/[\u4e00-\u9fff]/);
      }
    }
  });

  it("resolves every target_concept_id to a real atlas record", () => {
    const withTarget = comparisonEntries.filter((entry) => entry.comparison.target_concept_id);
    expect(withTarget.length).toBeGreaterThan(0);
    for (const entry of withTarget) {
      const target = comparisonTarget(entry);
      expect(target, entry.id).toBeDefined();
      expect(target?.id).toBe(entry.comparison.target_concept_id);
      expect(target?.id).not.toBe(entry.owner.id);
    }
  });

  it("counts statements and limits for the index ledger", () => {
    const stats = comparisonStats();
    expect(stats.dossiers).toBe(comparisonEntries.length);
    expect(stats.statements).toBeGreaterThan(stats.dossiers * 3);
    expect(stats.limits).toBeGreaterThanOrEqual(stats.dossiers);
    expect(stats.traditions).toBeGreaterThanOrEqual(2);
  });
});
