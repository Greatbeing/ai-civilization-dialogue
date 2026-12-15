import { concepts, humanQuestions, learningPaths } from "@ewc/content";
import { comparedLabel, comparisonEntries, comparisonQuestion } from "./comparisons";
import type { Locale } from "./site";
import { NAV, TRADITIONS, localePath } from "./site";

export interface SearchItem {
  kind: "concept" | "path" | "page" | "comparison" | "question";
  id: string;
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
  glyph?: string;
}

export function buildSearchIndex(locale: Locale): SearchItem[] {
  const isZh = locale === "zh";

  const conceptItems: SearchItem[] = concepts.map((concept) => ({
    kind: "concept",
    id: concept.id,
    title: isZh ? concept.labels.zh : concept.labels.en,
    subtitle: isZh
      ? `${concept.labels.en} · ${concept.labels.transliteration ?? ""}`
      : `${concept.labels.zh} · ${concept.labels.transliteration ?? ""}`,
    href: localePath(locale, `/atlas/${concept.id}`),
    keywords: [
      concept.labels.zh,
      concept.labels.en,
      concept.labels.transliteration,
      ...(concept.labels.aliases ?? []),
      concept.definition.short_zh,
      concept.definition.short_en,
      TRADITIONS[concept.tradition.id]?.[locale],
      concept.tradition.name,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
    glyph: concept.labels.original_script,
  }));

  const questionItems: SearchItem[] = humanQuestions.map((question) => ({
    kind: "question",
    id: question.id,
    title: isZh ? question.question_zh : question.question_en,
    subtitle: isZh ? question.standfirst_zh : question.standfirst_en,
    href: localePath(locale, `/questions/${question.slug}`),
    keywords: [
      question.question_zh,
      question.question_en,
      question.standfirst_zh,
      question.standfirst_en,
      ...question.sections.flatMap((section) => [
        section.heading_zh,
        section.heading_en,
        section.takeaway_zh,
        section.takeaway_en,
      ]),
    ]
      .join(" ")
      .toLowerCase(),
    glyph: "问",
  }));

  const pathItems: SearchItem[] = learningPaths.map((path) => ({
    kind: "path",
    id: path.id,
    title: isZh ? path.title_zh : path.title_en,
    subtitle: isZh ? path.subtitle_zh : path.subtitle_en,
    href: localePath(locale, `/paths/${path.id}`),
    keywords: [
      path.title_zh,
      path.title_en,
      path.subtitle_zh,
      path.subtitle_en,
      path.tradition.name,
      ...path.objectives_zh,
      ...path.objectives_en,
    ]
      .join(" ")
      .toLowerCase(),
    glyph: TRADITIONS[path.tradition.id]?.glyph,
  }));

  const comparisonItems: SearchItem[] = comparisonEntries.map((entry) => {
    const compared = comparedLabel(entry, locale);
    return {
      kind: "comparison" as const,
      id: entry.id,
      title: `${entry.owner.labels[locale]} ↔ ${compared}`,
      subtitle: comparisonQuestion(entry, locale),
      href: localePath(locale, `/compare/${entry.id}`),
      keywords: [
        entry.owner.labels.zh,
        entry.owner.labels.en,
        entry.comparison.compared_concept,
        entry.comparison.compared_concept_zh,
        entry.comparison.comparison_question,
        entry.comparison.comparison_question_zh,
        ...entry.comparison.similarities,
        ...entry.comparison.differences,
        ...entry.comparison.limits_of_analogy,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase(),
      glyph: "↔",
    };
  });

  const pageItems: SearchItem[] = NAV.map((item) => ({
    kind: "page",
    id: item.key,
    title: item[locale],
    subtitle: isZh ? "页面" : "Page",
    href: localePath(locale, item.path),
    keywords: `${item.zh} ${item.en} ${item.key}`.toLowerCase(),
  }));

  return [
    ...questionItems,
    ...conceptItems,
    ...comparisonItems,
    ...pathItems,
    ...pageItems,
  ];
}
