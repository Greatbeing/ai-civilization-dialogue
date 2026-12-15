import type { ConceptRecord } from "@ewc/content-schema";
import {
  escapeRegExp,
  isHan,
  normalizeText,
  tokenize,
  unique,
} from "./text";

export interface ConceptDocument {
  concept: ConceptRecord;
  weights: Map<string, number>;
  norm: number;
  tradition: ConceptRecord["tradition"]["id"];
}

export interface Index {
  documents: ConceptDocument[];
  idf: Map<string, number>;
  terms: Set<string>;
  averageLength: number;
}

export interface RetrievedConcept {
  concept: ConceptRecord;
  score: number;
  direct: boolean;
  /** First character index of any direct term in the normalised question. */
  position?: number;
  matchedTerms: string[];
}

const FIELD_WEIGHTS: Array<[keyof ConceptRecord | string, number]> = [
  ["labels", 6],
  ["definition", 3],
  ["scope_notes", 1.8],
  ["passages", 2.2],
  ["interpretations", 1.6],
  ["comparisons", 1.4],
  ["relations", 1.2],
  ["questions", 1.2],
  ["source_references", 0.4],
];

function collectText(value: unknown, output: string[] = []): string[] {
  if (typeof value === "string") {
    output.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectText(item, output);
  } else if (value && typeof value === "object") {
    for (const item of Object.values(value as Record<string, unknown>)) {
      collectText(item, output);
    }
  }
  return output;
}

const STOP_EN_FOR_DIRECT = new Set(["you", "a", "an", "the"]);

/** Terms whose presence in a question establishes a direct, on-topic hit. */
export function directTerms(concept: ConceptRecord): string[] {
  const terms: string[] = [];
  const labelZh = normalizeText(concept.labels.zh);
  if (labelZh) {
    for (const part of labelZh.split(/[\s/]+/).filter(Boolean)) {
      // "有" and "无" alone are ordinary function words in Chinese questions
      // ("有什么..."). The you/wu pair is matched by an explicit pattern below.
      if (concept.id === "concept-you-wu" && part.length === 1) continue;
      terms.push(part);
    }
  }
  const labelEn = normalizeText(concept.labels.en);
  if (labelEn) terms.push(labelEn);
  for (const alias of concept.labels.aliases ?? []) {
    const normalized = normalizeText(alias);
    if (!normalized) continue;
    // Keep multi-word aliases whole. Splitting them would turn function words
    // ("as", "in", "nothing") into spurious direct hits.
    terms.push(normalized);
  }
  for (const part of normalizeText(concept.labels.transliteration ?? "").split(
    /[\s/,]+/,
  )) {
    if (part.length > 1 && !STOP_EN_FOR_DIRECT.has(part)) terms.push(part);
  }
  return unique(terms.filter((term) => term.length > 0));
}

/** A verbatim quotation from a curated passage also counts as grounding. */
export function hasPassageHit(
  normalizedQuery: string,
  concept: ConceptRecord,
): boolean {
  const compactQuery = normalizedQuery.replace(/\s/g, "");
  for (const passage of concept.passages ?? []) {
    // Split the raw text first: normalisation replaces punctuation with spaces,
    // which would otherwise merge the clauses back together.
    const clauses = passage.text_zh
      .split(/[，。；！？：「」『』、,.;:!?()（）]/)
      .map((part) => normalizeText(part).replace(/\s/g, ""))
      .filter((part) => part.length >= 4);
    const whole = normalizeText(passage.text_zh).replace(/\s/g, "");
    if (whole.length >= 6 && compactQuery.includes(whole)) return true;
    if (clauses.some((clause) => compactQuery.includes(clause))) return true;
  }
  return false;
}

export interface DirectMatch {
  matched: boolean;
  position?: number;
}

export function matchDirect(
  normalizedQuery: string,
  concept: ConceptRecord,
): DirectMatch {
  if (
    concept.id === "concept-you-wu" &&
    /(有无|无有|有[与和及、]无|无[与和及、]有)/.test(normalizedQuery)
  ) {
    return { matched: true, position: normalizedQuery.search(/有无|无有|有[与和及、]无|无[与和及、]有/) };
  }
  let position: number | undefined;
  for (const term of directTerms(concept)) {
    let index = -1;
    if (isHan(term)) {
      index = normalizedQuery.indexOf(term);
    } else {
      const pattern = new RegExp(
        `(^|[^a-z0-9])${escapeRegExp(term)}([^a-z0-9]|$)`,
      );
      const match = pattern.exec(normalizedQuery);
      index = match ? match.index + (match[1]?.length ?? 0) : -1;
    }
    if (index >= 0 && (position === undefined || index < position)) {
      position = index;
    }
  }
  return position === undefined
    ? { matched: false }
    : { matched: true, position };
}

export function hasDirectHit(
  normalizedQuery: string,
  concept: ConceptRecord,
): boolean {
  return matchDirect(normalizedQuery, concept).matched;
}

export function buildIndex(concepts: ConceptRecord[]): Index {
  const documents: ConceptDocument[] = concepts.map((concept) => {
    const weights = new Map<string, number>();
    let squared = 0;

    for (const [field, weight] of FIELD_WEIGHTS) {
      const value = (concept as unknown as Record<string, unknown>)[field];
      if (value === undefined) continue;
      const texts = collectText(value);
      const fieldTerms = new Set(texts.flatMap((text) => tokenize(text)));
      for (const term of fieldTerms) {
        const next = (weights.get(term) ?? 0) + weight;
        weights.set(term, next);
      }
    }

    for (const value of weights.values()) squared += value * value;
    return {
      concept,
      weights,
      norm: Math.sqrt(squared) || 1,
      tradition: concept.tradition.id,
    };
  });

  const documentFrequency = new Map<string, number>();
  for (const document of documents) {
    for (const term of document.weights.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }

  const idf = new Map<string, number>();
  const total = documents.length;
  for (const [term, frequency] of documentFrequency) {
    idf.set(term, Math.log(1 + total / (1 + frequency)));
  }

  return {
    documents,
    idf,
    terms: new Set(documentFrequency.keys()),
    averageLength: 1,
  };
}

const TRADITION_HINTS: Array<[RegExp, ConceptRecord["tradition"]["id"]]> = [
  [/\bconfucian(?:ism|s)?\b|\bruis?t\b|\bconfucius\b|儒家|孔子|孔丘/, "confucian"],
  [/\bdaoist\b|\bdaoism\b|\btaoist\b|\btaoism\b|\blaozi\b|\blao tzu\b|道家|老子/, "daoist"],
  [/\bbuddhis(?:t|m)\b|\bbuddha\b|佛教|佛家|佛陀/, "buddhist"],
];

export function retrieve(
  question: string,
  concepts: ConceptRecord[],
  index: Index = buildIndex(concepts),
  limit = 4,
): RetrievedConcept[] {
  const normalizedQuery = normalizeText(question);
  const queryTerms = unique(tokenize(question)).filter((term) =>
    index.terms.has(term),
  );
  const traditionHints = TRADITION_HINTS.filter(([pattern]) =>
    pattern.test(normalizedQuery),
  ).map(([, tradition]) => tradition);

  const results: RetrievedConcept[] = index.documents.map((document) => {
    const matchedTerms: string[] = [];
    let score = 0;

    for (const term of queryTerms) {
      const weight = document.weights.get(term);
      if (!weight) continue;
      matchedTerms.push(term);
      const idf = index.idf.get(term) ?? 1;
      score += (idf * weight) / document.norm;
    }

    const labelMatch = matchDirect(normalizedQuery, document.concept);
    const passageMatch = hasPassageHit(normalizedQuery, document.concept);
    const direct = labelMatch.matched || passageMatch;
    if (direct) score += 0.35;
    if (traditionHints.includes(document.tradition)) score += 0.06;

    return {
      concept: document.concept,
      score,
      direct,
      position: labelMatch.position,
      matchedTerms,
    };
  });

  return results
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
