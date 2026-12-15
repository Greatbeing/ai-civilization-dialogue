import { concepts, getConcept, humanQuestions } from "@ewc/content";
import type {
  ConceptRecord,
  HumanQuestion,
  HumanQuestionSection,
  Passage,
  SourceReference,
} from "@ewc/content-schema";

export type ResolvedQuestionSection = {
  section: HumanQuestionSection;
  concept?: ConceptRecord;
  passage?: Passage;
};

export type QuestionSource = {
  source: SourceReference;
  concept: ConceptRecord;
  primary: boolean;
};

export function questionHref(locale: string, slug: string): string {
  return `/${locale}/questions/${slug}`;
}

export function getQuestionBySlug(slug: string): HumanQuestion | undefined {
  return humanQuestions.find((question) => question.slug === slug);
}

export function getQuestionByNumber(number: number): HumanQuestion | undefined {
  return humanQuestions.find((question) => question.number === number);
}

/** Resolve every section against the atlas; missing records are left visible. */
export function resolveQuestionSections(
  question: HumanQuestion,
): ResolvedQuestionSection[] {
  return question.sections.map((section) => {
    const concept = getConcept(section.concept_id);
    const passage = concept?.passages?.find(
      (item) => item.id === section.passage_id,
    );
    return { section, concept, passage };
  });
}

/**
 * A reading has no separate source ledger. It inherits the sources of the
 * concept records it composes. Passage sources are marked primary; the rest
 * are further reading from those records.
 */
export function questionSources(question: HumanQuestion): QuestionSource[] {
  const primaryIds = new Set(
    resolveQuestionSections(question)
      .map((item) => item.passage?.source_reference_id)
      .filter((id): id is string => Boolean(id)),
  );
  const seen = new Set<string>();
  const sources: QuestionSource[] = [];

  for (const item of resolveQuestionSections(question)) {
    if (!item.concept) continue;
    for (const source of item.concept.source_references) {
      const key = `${item.concept.id}:${source.id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      sources.push({
        source,
        concept: item.concept,
        primary: primaryIds.has(source.id),
      });
    }
  }

  return sources.sort((left, right) => {
    if (left.primary && !right.primary) return -1;
    if (!left.primary && right.primary) return 1;
    return left.source.title.localeCompare(right.source.title);
  });
}

export function questionTraditions(question: HumanQuestion): string[] {
  const traditions = resolveQuestionSections(question)
    .map((item) => item.concept?.tradition.id)
    .filter((id): id is NonNullable<typeof id> => Boolean(id));
  return [...new Set(traditions)];
}

export function adjacentQuestions(question: HumanQuestion): {
  previous?: HumanQuestion;
  next?: HumanQuestion;
} {
  return {
    previous: getQuestionByNumber(question.number - 1),
    next: getQuestionByNumber(question.number + 1),
  };
}

/** Used by tests and the index ledger to keep the series honest. */
export function questionConceptCount(question: HumanQuestion): number {
  return new Set(question.sections.map((section) => section.concept_id)).size;
}

export const questionCount = humanQuestions.length;
export const questionConceptTotal = new Set(
  concepts.filter((concept) =>
    humanQuestions.some((question) =>
      question.sections.some((section) => section.concept_id === concept.id),
    ),
  ).map((concept) => concept.id),
).size;
