import { concepts } from "@ewc/content";
import type { Comparison, ConceptRecord } from "@ewc/content-schema";
import type { Locale } from "./site";

/**
 * The comparison room is derived from the concept records, not stored twice.
 * Every dossier on `/compare` is a view over a comparison already embedded in
 * the record that owns it, so the two can never drift apart.
 */
export interface ComparisonEntry {
  id: string;
  ordinal: number;
  owner: ConceptRecord;
  comparison: Comparison;
}

export const comparisonEntries: ComparisonEntry[] = concepts.flatMap((owner) =>
  owner.comparisons.map((comparison) => ({ id: comparison.id, owner, comparison })),
).map((entry, index) => ({ ...entry, ordinal: index + 1 }));

const byId = new Map(comparisonEntries.map((entry) => [entry.id, entry]));

export function getComparisonEntry(id: string): ComparisonEntry | undefined {
  return byId.get(id);
}

export function comparisonTarget(entry: ComparisonEntry): ConceptRecord | undefined {
  const id = entry.comparison.target_concept_id;
  if (!id) return undefined;
  return concepts.find((concept) => concept.id === id);
}

export function comparisonLabel(entry: ComparisonEntry, locale: Locale): string {
  return entry.owner.labels[locale];
}

export function comparedLabel(entry: ComparisonEntry, locale: Locale): string {
  const comparison = entry.comparison;
  return locale === "zh"
    ? comparison.compared_concept_zh ?? comparison.compared_concept
    : comparison.compared_concept;
}

export function comparisonQuestion(entry: ComparisonEntry, locale: Locale): string {
  const comparison = entry.comparison;
  return locale === "zh"
    ? comparison.comparison_question_zh ?? comparison.comparison_question
    : comparison.comparison_question;
}

export interface ComparisonText {
  similarities: string[];
  differences: string[];
  limits: string[];
}

export function comparisonText(entry: ComparisonEntry, locale: Locale): ComparisonText {
  const comparison = entry.comparison;
  if (locale === "zh") {
    return {
      similarities: comparison.similarities_zh ?? comparison.similarities,
      differences: comparison.differences_zh ?? comparison.differences,
      limits: comparison.limits_of_analogy_zh ?? comparison.limits_of_analogy,
    };
  }
  return {
    similarities: comparison.similarities,
    differences: comparison.differences,
    limits: comparison.limits_of_analogy,
  };
}

export function comparisonStats() {
  const statements = comparisonEntries.reduce((total, entry) => {
    const comparison = entry.comparison;
    return (
      total +
      comparison.similarities.length +
      comparison.differences.length +
      comparison.limits_of_analogy.length
    );
  }, 0);
  return {
    dossiers: comparisonEntries.length,
    statements,
    traditions: new Set(comparisonEntries.map((entry) => entry.owner.tradition.id)).size,
    limits: comparisonEntries.reduce(
      (total, entry) => total + entry.comparison.limits_of_analogy.length,
      0,
    ),
  };
}
