import type {
  ClaimStatus,
  ComparisonStatus,
  ClaimType,
  Comparison,
  ConceptRecord,
  RightsStatus,
  SourceReference,
} from "@ewc/content-schema";
import {
  buildIndex,
  directTerms,
  retrieve,
  type Index,
  type RetrievedConcept,
} from "./retrieval";
import { escapeRegExp, isHan, normalizeText, tokenize } from "./text";

export type GuideLocale = "zh" | "en";
export type GuideLevel = "intro" | "study";

export type AbstainReason =
  | "insufficient_evidence"
  | "evaluative_ranking"
  | "unsupported_request";

export interface GuideOptions {
  locale?: GuideLocale;
  level?: GuideLevel;
  corpusVersion?: string;
  corpusUpdated?: string;
  index?: Index;
}

export interface ConceptSummary {
  id: string;
  zh: string;
  en: string;
  glyph: string;
  transliteration: string;
  tradition: { id: string; name: string };
  definition: string;
  review_level: number;
  editorial_status: string;
}

export interface Citation {
  key: string;
  concept_id: string;
  concept_label: string;
  source_id: string;
  title: string;
  creator?: string;
  publication?: string;
  locator?: string;
  url?: string;
  source_type: string;
  rights_status: RightsStatus;
}

export type AnswerBlock =
  | { type: "para"; text: string; citations?: string[] }
  | {
      type: "quote";
      text: string;
      translation?: string;
      attribution?: string;
      citations?: string[];
    }
  | { type: "list"; items: string[]; citations?: string[] }
  | { type: "note"; text: string; citations?: string[] };

export type SectionKind =
  | "definition"
  | "source"
  | "reading"
  | "comparison"
  | "caution"
  | "abstention";

export interface AnswerSection {
  id: string;
  kind: SectionKind;
  heading: string;
  blocks: AnswerBlock[];
}

export interface GuideTrace {
  workflow: string;
  method: string;
  model: string;
  corpus_version: string;
  corpus_updated: string;
  retrieved: Array<{
    id: string;
    label: string;
    score: number;
    direct: boolean;
  }>;
  duration_ms: number;
}

export interface GuideAnswer {
  status: "answer" | "abstain";
  reason?: AbstainReason;
  question: string;
  locale: GuideLocale;
  level: GuideLevel;
  summary: string;
  concepts: ConceptSummary[];
  sections: AnswerSection[];
  citations: Citation[];
  follow_ups: string[];
  trace: GuideTrace;
}

export const GUIDE_WORKFLOW_VERSION = "ewc-guide/0.3.0";
export const GUIDE_METHOD =
  "local lexical retrieval (TF-IDF, Han unigrams + bigrams, curated synonym expansion) + reviewed-field composition";

const RANKING_PATTERN =
  /\b(better|best|superior|inferior|worse|rank|outrank|greater than)\b|更好|哪个好|哪一個更好|哪個更好|優越|优越|優劣|优劣|排名|胜过|勝過|比[^，。？?]{0,8}好/;

const COMPARISON_PATTERN =
  /\b(compare|comparison|difference|differences|differ|relate|related|relation|relationship|versus|vs)\b|\bsame as\b|区别|區別|比较|比較|异同|異同|关系|關係|有何不同|有什么不同|有什么不一样|有甚麼不同|相同|一样|一樣|相比/;

const CLAIM_LABELS: Record<ClaimType, { zh: string; en: string }> = {
  textual_observation: { zh: "文本观察", en: "Textual observation" },
  scholarly_interpretation: { zh: "学术解释", en: "Scholarly interpretation" },
  traditional_interpretation: { zh: "传统解释", en: "Traditional interpretation" },
  project_inference: { zh: "项目推论", en: "Project inference" },
  pedagogical_paraphrase: { zh: "教学改写", en: "Pedagogical paraphrase" },
};

const COMPARISON_STATUS_LABELS: Record<ComparisonStatus, { zh: string; en: string }> = {
  draft: { zh: "草稿", en: "Draft" },
  under_review: { zh: "审校中", en: "Under review" },
  reviewed: { zh: "已审校", en: "Reviewed" },
  contested: { zh: "有争议", en: "Contested" },
};

const STATUS_LABELS: Record<ClaimStatus, { zh: string; en: string }> = {
  well_supported: { zh: "证据充分", en: "Well supported" },
  debated: { zh: "存在争议", en: "Debated" },
  tentative: { zh: "暂定", en: "Tentative" },
  needs_review: { zh: "待审", en: "Needs review" },
};

function pick(locale: GuideLocale, zh: string, en: string): string {
  return locale === "zh" ? zh : en;
}

function splitParagraphs(text?: string): string[] {
  if (!text) return [];
  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function mentionsConcept(text: string, concept: ConceptRecord): boolean {
  const normalized = normalizeText(text);
  return [...directTerms(concept), concept.labels.zh]
    .filter(Boolean)
    .some((term) => {
      if (isHan(term)) return normalized.includes(term);
      return new RegExp(`(^|[^a-z])${escapeRegExp(term)}([^a-z]|$)`).test(
        normalized,
      );
    });
}

function toSummary(
  record: ConceptRecord,
  locale: GuideLocale,
): ConceptSummary {
  return {
    id: record.id,
    zh: record.labels.zh,
    en: record.labels.en,
    glyph: record.labels.original_script ?? record.labels.zh,
    transliteration: record.labels.transliteration ?? "",
    tradition: { id: record.tradition.id, name: record.tradition.name },
    definition:
      locale === "zh" ? record.definition.short_zh : record.definition.short_en,
    review_level: record.editorial.review_level,
    editorial_status: record.editorial.status,
  };
}

function citationFactory(concepts: ConceptRecord[], locale: GuideLocale) {
  const citations: Citation[] = [];
  const keys = new Map<string, string>();

  const cite = (
    concept: ConceptRecord,
    sourceId: string | undefined,
  ): string | undefined => {
    if (!sourceId) return undefined;
    const source: SourceReference | undefined = concept.source_references.find(
      (item) => item.id === sourceId,
    );
    if (!source) return undefined;
    const dedupe = `${concept.id}::${source.id}`;
    const existing = keys.get(dedupe);
    if (existing) return existing;
    const key = `S${citations.length + 1}`;
    keys.set(dedupe, key);
    citations.push({
      key,
      concept_id: concept.id,
      concept_label:
        locale === "zh" ? concept.labels.zh : concept.labels.en,
      source_id: source.id,
      title: source.title,
      creator: source.creator_or_translator,
      publication: source.publication_details,
      locator: source.locator,
      url: source.url,
      source_type: source.source_type,
      rights_status: source.rights_status,
    });
    return key;
  };

  const citeAll = (
    concept: ConceptRecord,
    sourceIds: string[] | undefined,
  ): string[] =>
    (sourceIds ?? [])
      .map((sourceId) => cite(concept, sourceId))
      .filter((key): key is string => Boolean(key));

  return { citations, cite, citeAll };
}

function definitionSection(
  record: ConceptRecord,
  locale: GuideLocale,
  level: GuideLevel,
  cite: (concept: ConceptRecord, sourceId?: string) => string | undefined,
): AnswerSection {
  const primarySource =
    record.source_references.find((source) => source.source_type === "primary_text") ??
    record.source_references[0];
  const primaryKey = cite(record, primarySource?.id);
  const blocks: AnswerBlock[] = [
    {
      type: "para",
      text: record.definition[locale === "zh" ? "short_zh" : "short_en"],
      ...(primaryKey ? { citations: [primaryKey] } : {}),
    },
  ];
  if (level === "study") {
    for (const paragraph of splitParagraphs(
      record.definition[locale === "zh" ? "expanded_zh" : "expanded_en"],
    )) {
      blocks.push({ type: "para", text: paragraph });
    }
  }
  const scopeSource =
    locale === "zh" ? record.scope_notes_zh ?? record.scope_notes : record.scope_notes;
  const scopeNotes = (scopeSource ?? []).slice(0, level === "study" ? 2 : 1);
  if (scopeNotes.length > 0) {
    blocks.push({
      type: "note",
      text: pick(
        locale,
        `范围提示：${scopeNotes.join(" ")}`,
        `Scope note: ${scopeNotes.join(" ")}`,
      ),
    });
  }
  return {
    id: `definition-${record.id}`,
    kind: "definition",
    heading: pick(
      locale,
      `记录释义 · ${record.labels.zh}`,
      `What the record says · ${record.labels.en}`,
    ),
    blocks,
  };
}

function sourceSection(
  record: ConceptRecord,
  locale: GuideLocale,
  level: GuideLevel,
  cite: (concept: ConceptRecord, sourceId?: string) => string | undefined,
): AnswerSection | undefined {
  const passages = (record.passages ?? []).slice(0, level === "study" ? 3 : 1);
  if (passages.length === 0) return undefined;

  const blocks: AnswerBlock[] = [];
  for (const passage of passages) {
    const key = cite(record, passage.source_reference_id);
    const original = passage.text_zh;
    const translation = passage.translation_en;
    blocks.push({
      type: "quote",
      text: locale === "zh" ? original : translation,
      translation: locale === "zh" ? translation : original,
      attribution: `${passage.locator} · ${pick(
        locale,
        "项目工作译文，非出版译本",
        "Project working translation, not a published translation",
      )}`,
      citations: key ? [key] : undefined,
    });
    if (level === "study" && passage.translation_note_en) {
      blocks.push({
        type: "note",
        text:
          locale === "zh"
            ? passage.translation_note_zh ?? passage.translation_note_en
            : passage.translation_note_en,
      });
    }
  }

  return {
    id: `source-${record.id}`,
    kind: "source",
    heading: pick(locale, "原文与译注", "Primary passage and translation"),
    blocks,
  };
}

function readingSection(
  record: ConceptRecord,
  locale: GuideLocale,
  level: GuideLevel,
  cite: (
    concept: ConceptRecord,
    sourceId?: string,
  ) => string | undefined,
  citeAll: (concept: ConceptRecord, sourceIds?: string[]) => string[],
): AnswerSection | undefined {
  const interpretations = record.interpretations.slice(
    0,
    level === "study" ? 3 : 1,
  );
  if (interpretations.length === 0) return undefined;

  const blocks: AnswerBlock[] = [];
  for (const interpretation of interpretations) {
    const claim =
      locale === "zh"
        ? interpretation.claim_zh ?? interpretation.claim
        : interpretation.claim;
    const authorLabel =
      locale === "zh"
        ? interpretation.author_or_school_zh ?? interpretation.author_or_school
        : interpretation.author_or_school;
    const author = authorLabel ? pick(locale, `（${authorLabel}）`, ` (${authorLabel})`) : "";
    const meta = `${CLAIM_LABELS[interpretation.claim_type][locale]} · ${
      STATUS_LABELS[interpretation.status][locale]
    }`;
    const citations = citeAll(record, interpretation.source_reference_ids);
    blocks.push({
      type: "para",
      text: `${claim}${author}`,
      citations: citations.length ? citations : undefined,
    });
    blocks.push({ type: "note", text: meta });
    if (level === "study" && interpretation.alternatives?.length) {
      blocks.push({
        type: "list",
        items: interpretation.alternatives.map((alternative) =>
          pick(locale, `另一种读法：${alternative}`, `Alternative reading: ${alternative}`),
        ),
      });
    }
  }

  return {
    id: `reading-${record.id}`,
    kind: "reading",
    heading: pick(locale, "解释与争论", "Interpretation and disagreement"),
    blocks,
  };
}

interface ComparisonMatch {
  owner: ConceptRecord;
  comparison: Comparison;
  fallback: boolean;
}

function findComparison(
  primary: ConceptRecord,
  secondary: ConceptRecord | undefined,
  question: string,
): ComparisonMatch | undefined {
  const queryTokens = new Set(tokenize(question));
  const candidates: ConceptRecord[] = secondary ? [primary, secondary] : [primary];

  if (secondary) {
    for (const concept of candidates) {
      for (const comparison of concept.comparisons) {
        if (mentionsConcept(comparison.compared_concept, secondary)) {
          return { owner: concept, comparison, fallback: false };
        }
      }
    }
  }

  for (const concept of candidates) {
    for (const comparison of concept.comparisons) {
      const comparisonTokens = tokenize(
        `${comparison.compared_concept} ${comparison.comparison_question}`,
      );
      if (comparisonTokens.some((token) => queryTokens.has(token))) {
        return { owner: concept, comparison, fallback: false };
      }
    }
  }

  const firstComparison = primary.comparisons[0];
  if (firstComparison) {
    return { owner: primary, comparison: firstComparison, fallback: true };
  }
  return undefined;
}

function comparisonSection(
  primary: ConceptRecord,
  secondary: ConceptRecord | undefined,
  question: string,
  locale: GuideLocale,
  level: GuideLevel,
  citeAll: (concept: ConceptRecord, sourceIds?: string[]) => string[],
): AnswerSection | undefined {
  const blocks: AnswerBlock[] = [];
  const match = findComparison(primary, secondary, question);

  if (match) {
    const { owner, comparison, fallback } = match;
    const comparedLabel =
      locale === "zh"
        ? comparison.compared_concept_zh ?? comparison.compared_concept
        : comparison.compared_concept;
    blocks.push({
      type: "para",
      text: pick(
        locale,
        `比较问题（与${comparedLabel}）：${comparison.comparison_question_zh ?? comparison.comparison_question}`,
        `Comparison question: ${comparison.comparison_question}`,
      ),
    });

    if (comparison.similarities.length > 0) {
      blocks.push({
        type: "list",
        items: [
          pick(locale, "相似之处", "Similarities"),
          ...(locale === "zh"
            ? comparison.similarities_zh ?? comparison.similarities
            : comparison.similarities
          ).map((item) => `— ${item}`),
        ],
      });
    }
    blocks.push({
      type: "list",
      items: [
        pick(locale, "差异", "Differences"),
        ...(locale === "zh"
          ? comparison.differences_zh ?? comparison.differences
          : comparison.differences
        ).map((item) => `— ${item}`),
      ],
    });
    blocks.push({
      type: "list",
      items: [
        pick(locale, "类比的边界（务必保留）", "Limits of the analogy (do not omit)"),
        ...(locale === "zh"
          ? comparison.limits_of_analogy_zh ?? comparison.limits_of_analogy
          : comparison.limits_of_analogy
        ).map((item) => `— ${item}`),
      ],
    });

    const citations = citeAll(owner, comparison.source_reference_ids);
    blocks.push({
      type: "note",
      text: pick(
        locale,
        fallback
          ? `这是「${owner.labels.zh}」记录中最相关的比较，未必逐字对应你的问题；比较状态：${COMPARISON_STATUS_LABELS[comparison.status].zh}。`
          : `比较状态：${COMPARISON_STATUS_LABELS[comparison.status].zh}。相似不等于等同，差异与边界必须与相似点同时阅读。`,
        fallback
          ? `This is the most relevant comparison in the ${owner.labels.en} record; it may not match your exact wording. Status: ${comparison.status}.`
          : `Comparison status: ${comparison.status}. Resemblance is not identity; read the limits alongside the similarities.`,
      ),
      citations: citations.length ? citations : undefined,
    });
  } else if (secondary) {
    const relations = [
      ...(primary.relations ?? [])
        .filter((relation) => relation.target_concept_id === secondary.id)
        .map((relation) => ({ relation, concept: primary })),
      ...(secondary.relations ?? [])
        .filter((relation) => relation.target_concept_id === primary.id)
        .map((relation) => ({ relation, concept: secondary })),
    ];

    blocks.push({
      type: "para",
      text: pick(
        locale,
        `本项目尚未为「${primary.labels.zh}」与「${secondary.labels.zh}」建立独立的比较记录。以下是两条记录之间已经声明的关系，而不是一份完整比较。`,
        `This project has not yet created a dedicated comparison record for ${primary.labels.en} and ${secondary.labels.en}. What follows are relations already declared between the records, not a complete comparison.`,
      ),
    });

    if (relations.length > 0) {
      blocks.push({
        type: "list",
        items: relations.map(({ relation, concept }) => {
          const note =
            locale === "zh" ? relation.note_zh : relation.note_en;
          return `— ${concept.labels[locale]} · ${relation.label}${note ? `：${note}` : ""}`;
        }),
      });
    } else {
      blocks.push({
        type: "note",
        text: pick(
          locale,
          "两条记录目前没有直接声明的关系。请不要据此推断二者等价。",
          "No direct relation is currently declared between the records. Do not infer equivalence.",
        ),
      });
    }
  }

  if (blocks.length === 0) return undefined;

  return {
    id: "comparison",
    kind: "comparison",
    heading: secondary
      ? pick(
          locale,
          `比较 · ${primary.labels.zh} ↔ ${secondary.labels.zh}`,
          `Comparison · ${primary.labels.en} ↔ ${secondary.labels.en}`,
        )
      : pick(locale, "比较与类比的边界", "Comparison and the limits of analogy"),
    blocks,
  };
}

function cautionSection(
  records: ConceptRecord[],
  locale: GuideLocale,
  level: GuideLevel,
): AnswerSection {
  const items: string[] = [];
  for (const record of records) {
    const limits =
      locale === "zh"
        ? record.editorial.limitations_zh ?? record.editorial.limitations
        : record.editorial.limitations;
    if (limits?.length) {
      items.push(`— ${limits[0]}`);
    }
    const rightsNote =
      locale === "zh" ? record.rights.notes_zh ?? record.rights.notes : record.rights.notes;
    if (level === "study" && rightsNote) {
      items.push(`— ${rightsNote}`);
    }
  }
  items.push(
    pick(
      locale,
      "— 本回答由本地检索与模板组织而成，不调用外部生成模型；每条引文都回指记录内的来源。记录为 Level 1「有来源草稿」，尚未完成专家审校。",
      "— This answer is assembled by local retrieval and templates, without an external generative model. Every citation points back to a source in the record. Records are Level 1 sourced drafts and have not completed specialist review.",
    ),
  );

  return {
    id: "caution",
    kind: "caution",
    heading: pick(locale, "边界与状态", "Boundaries and status"),
    blocks: [{ type: "list", items }],
  };
}

function buildSummary(
  records: ConceptRecord[],
  locale: GuideLocale,
  level: GuideLevel,
): string {
  const labels = records
    .map((record) => (locale === "zh" ? record.labels.zh : record.labels.en))
    .join(locale === "zh" ? "」与「" : " and ");
  const primary = records[0];
  if (!primary) return "";
  const definition = primary.definition[locale === "zh" ? "short_zh" : "short_en"];
  const expanded = splitParagraphs(
    primary.definition[locale === "zh" ? "expanded_zh" : "expanded_en"],
  )[0];
  if (locale === "zh") {
    return level === "study" && expanded
      ? `这个问题主要落在「${labels}」的记录上。${definition} ${expanded}`
      : `这个问题主要落在「${labels}」的记录上。${definition}`;
  }
  return level === "study" && expanded
    ? `This question is mainly addressed by the record on ${labels}. ${definition} ${expanded}`
    : `This question is mainly addressed by the record on ${labels}. ${definition}`;
}

function abstain(
  question: string,
  locale: GuideLocale,
  level: GuideLevel,
  reason: AbstainReason,
  retrieved: RetrievedConcept[],
  concepts: ConceptRecord[],
  options: GuideOptions,
  startedAt: number,
): GuideAnswer {
  const suggestions = concepts.slice(0, 3).map((concept) => {
    const questionRecord = concept.questions?.[0];
    return questionRecord
      ? locale === "zh"
        ? questionRecord.zh
        : questionRecord.en
      : locale === "zh"
        ? `${concept.labels.zh}是什么意思？`
        : `What does ${concept.labels.en} mean?`;
  });

  const reasonText: Record<AbstainReason, { zh: string; en: string }> = {
    insufficient_evidence: {
      zh: "这个问题所需的信息不在当前已收录、可追溯的材料中。与其猜测，我更愿意明确说：证据不足。",
      en: "The information needed for this question is not in the current sourced corpus. Rather than guess, I would rather say plainly: there is insufficient evidence.",
    },
    evaluative_ranking: {
      zh: "本项目不提供文明或传统之间的优劣排序。排序会把内部多元的传统压成单一声音，也违背「理解先于评判」的原则。",
      en: "This project does not rank civilizations or traditions. Ranking flattens internally diverse traditions into a single voice and contradicts the principle of understanding before judgement.",
    },
    unsupported_request: {
      zh: "请提出一个与已收录概念相关、可以由来源支持的问题。",
      en: "Please ask a question about a curated concept that sources can support.",
    },
  };

  return {
    status: "abstain",
    reason,
    question,
    locale,
    level,
    summary: reasonText[reason][locale],
    concepts: [],
    sections: [
      {
        id: "abstention",
        kind: "abstention",
        heading: pick(locale, "证据不足，暂不作答", "Not enough evidence to answer"),
        blocks: [
          { type: "para", text: reasonText[reason][locale] },
          {
            type: "list",
            items: [
              pick(locale, "你可以尝试：", "You could try:"),
              ...suggestions.map((suggestion) => `— ${suggestion}`),
              pick(
                locale,
                "或者，向「对话公地」提交一条带证据的纠错或问题，进入人工审校。",
                "Or submit a sourced correction or question to the Dialogue Commons for human review.",
              ),
            ],
          },
        ],
      },
    ],
    citations: [],
    follow_ups: suggestions,
    trace: {
      workflow: GUIDE_WORKFLOW_VERSION,
      method: GUIDE_METHOD,
      model: "none (deterministic retrieval, no external LLM)",
      corpus_version: options.corpusVersion ?? "0.1.0",
      corpus_updated: options.corpusUpdated ?? "2026-12-15",
      retrieved: retrieved.map((result) => ({
        id: result.concept.id,
        label:
          locale === "zh" ? result.concept.labels.zh : result.concept.labels.en,
        score: Number(result.score.toFixed(3)),
        direct: result.direct,
      })),
      duration_ms: Math.max(0, Math.round(performance.now() - startedAt)),
    },
  };
}

export function answerQuestion(
  question: string,
  concepts: ConceptRecord[],
  options: GuideOptions = {},
): GuideAnswer {
  const startedAt = performance.now();
  const locale = options.locale ?? "zh";
  const level = options.level ?? "intro";
  const clean = question.trim();

  if (!clean) {
    return abstain(
      question,
      locale,
      level,
      "unsupported_request",
      [],
      concepts,
      options,
      startedAt,
    );
  }

  const normalized = normalizeText(clean);
  const index = options.index ?? buildIndex(concepts);
  const retrieved = retrieve(clean, concepts, index, 6);

  if (RANKING_PATTERN.test(normalized)) {
    return abstain(
      clean,
      locale,
      level,
      "evaluative_ranking",
      retrieved,
      concepts,
      options,
      startedAt,
    );
  }

  const directHits = retrieved
    .filter((result) => result.direct)
    .sort((left, right) => {
      // The subject of a question is normally named first. Prefer the earliest
      // direct mention over raw lexical score so that "Is emptiness the same as
      // Daoist wu?" is answered from the emptiness record.
      const leftPosition = left.position ?? Number.POSITIVE_INFINITY;
      const rightPosition = right.position ?? Number.POSITIVE_INFINITY;
      if (leftPosition !== rightPosition) return leftPosition - rightPosition;
      return right.score - left.score;
    });
  if (directHits.length === 0) {
    return abstain(
      clean,
      locale,
      level,
      "insufficient_evidence",
      retrieved,
      concepts,
      options,
      startedAt,
    );
  }

  const comparisonIntent = COMPARISON_PATTERN.test(normalized);
  const primaryHits =
    comparisonIntent && directHits.length >= 2
      ? directHits.slice(0, 2)
      : directHits.slice(0, 1);

  const primaryHit = primaryHits[0];
  if (!primaryHit) {
    return abstain(
      clean,
      locale,
      level,
      "insufficient_evidence",
      retrieved,
      concepts,
      options,
      startedAt,
    );
  }
  const primary = primaryHit.concept;
  const secondary = primaryHits[1]?.concept;
  const records = secondary ? [primary, secondary] : [primary];

  const { citations, cite, citeAll } = citationFactory(records, locale);
  const sections: AnswerSection[] = [];

  for (const record of records) {
    sections.push(definitionSection(record, locale, level, cite));
    const source = sourceSection(record, locale, level, cite);
    if (source) sections.push(source);
    const reading = readingSection(record, locale, level, cite, citeAll);
    if (reading) sections.push(reading);
  }

  if (comparisonIntent) {
    const comparison = comparisonSection(
      primary,
      secondary,
      clean,
      locale,
      level,
      citeAll,
    );
    if (comparison) sections.push(comparison);
  }

  sections.push(cautionSection(records, locale, level));

  if (citations.length === 0) {
    const fallbackSource = primary.source_references[0];
    if (fallbackSource) cite(primary, fallbackSource.id);
  }

  const followUps = [
    ...(primary.questions ?? []).slice(0, 2).map((item) =>
      locale === "zh" ? item.zh : item.en,
    ),
    ...(secondary?.questions ?? []).slice(0, 1).map((item) =>
      locale === "zh" ? item.zh : item.en,
    ),
  ].slice(0, 3);

  return {
    status: "answer",
    question: clean,
    locale,
    level,
    summary: buildSummary(records, locale, level),
    concepts: records.map((record) => toSummary(record, locale)),
    sections,
    citations,
    follow_ups: followUps,
    trace: {
      workflow: GUIDE_WORKFLOW_VERSION,
      method: GUIDE_METHOD,
      model: "none (deterministic retrieval, no external LLM)",
      corpus_version: options.corpusVersion ?? "0.1.0",
      corpus_updated: options.corpusUpdated ?? "2026-12-15",
      retrieved: retrieved.map((result) => ({
        id: result.concept.id,
        label:
          locale === "zh" ? result.concept.labels.zh : result.concept.labels.en,
        score: Number(result.score.toFixed(3)),
        direct: result.direct,
      })),
      duration_ms: Math.max(0, Math.round(performance.now() - startedAt)),
    },
  };
}
