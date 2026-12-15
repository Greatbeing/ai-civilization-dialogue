/**
 * Shared types for East-West Commons content records.
 *
 * These types mirror concept.schema.json (v0.2). Schema validation is performed
 * with a Draft 2020-12 validator in tests; the TypeScript types exist so the web
 * app and the AI core can consume records without `any`.
 *
 * Licence: Apache-2.0 (software). Record contents themselves are CC BY 4.0.
 */

export type TraditionId = "confucian" | "daoist" | "buddhist";

export type SourceType =
  | "primary_text"
  | "critical_edition"
  | "translation"
  | "scholarship"
  | "institutional_source"
  | "practitioner_testimony"
  | "other";

export type RightsStatus =
  | "public_domain_verified"
  | "open_license_verified"
  | "permission_granted"
  | "quotation_review_required"
  | "restricted"
  | "unknown";

export type ClaimType =
  | "textual_observation"
  | "scholarly_interpretation"
  | "traditional_interpretation"
  | "project_inference"
  | "pedagogical_paraphrase";

export type ClaimStatus = "well_supported" | "debated" | "tentative" | "needs_review";

export type ComparisonStatus = "draft" | "under_review" | "reviewed" | "contested";

export type EditorialStatus =
  | "draft"
  | "needs_sources"
  | "under_review"
  | "approved"
  | "published"
  | "contested"
  | "needs_revision"
  | "withdrawn";

export type ReviewLevel = 0 | 1 | 2 | 3 | 4;

export type RelationType =
  | "part_of"
  | "influenced_by"
  | "historically_related_to"
  | "contrasts_with"
  | "resembles_in_some_respects"
  | "translated_as"
  | "interpreted_by"
  | "appears_in"
  | "contested_by"
  | "not_equivalent_to"
  | "paired_with";

export interface ConceptLabels {
  zh: string;
  en: string;
  original_script?: string;
  transliteration?: string;
  aliases?: string[];
}

export interface Tradition {
  id: TraditionId;
  name: string;
  school_or_lineage?: string | null;
  historical_scope?: string;
  geographical_scope?: string;
}

export interface ConceptDefinition {
  short_zh: string;
  short_en: string;
  expanded_zh?: string;
  expanded_en?: string;
  status: "draft" | "under_review" | "reviewed";
}

export interface Passage {
  id: string;
  locator: string;
  text_zh: string;
  translation_en: string;
  translation_status?:
    | "project_working_translation"
    | "public_domain_translation"
    | "licensed_translation"
    | "original_english";
  translation_note_zh?: string;
  translation_note_en?: string;
  source_reference_id: string;
}

export interface SourceReference {
  id: string;
  source_type: SourceType;
  title: string;
  creator_or_translator?: string;
  publication_details?: string;
  locator?: string;
  url?: string;
  language?: string;
  rights_status: RightsStatus;
  license?: string;
  supports: string[];
  supports_zh?: string[];
}

export interface Interpretation {
  id: string;
  claim: string;
  claim_zh?: string;
  claim_type: ClaimType;
  author_or_school?: string;
  author_or_school_zh?: string;
  source_reference_ids: string[];
  alternatives?: string[];
  alternatives_zh?: string[];
  status: ClaimStatus;
}

export interface Comparison {
  id: string;
  compared_concept: string;
  compared_concept_zh?: string;
  target_concept_id?: string;
  comparison_question: string;
  comparison_question_zh?: string;
  similarities: string[];
  similarities_zh?: string[];
  differences: string[];
  differences_zh?: string[];
  limits_of_analogy: string[];
  limits_of_analogy_zh?: string[];
  source_reference_ids: string[];
  status: ComparisonStatus;
}

export interface ConceptRelation {
  type: RelationType;
  target_concept_id?: string;
  label: string;
  note_zh?: string;
  note_en?: string;
}

export interface GuideQuestion {
  zh: string;
  en: string;
}

export interface ConceptRights {
  record_content_license: string;
  third_party_material_reviewed: boolean;
  notes?: string;
  notes_zh?: string;
}

export interface ConceptEditorial {
  status: EditorialStatus;
  review_level: ReviewLevel;
  reviewers?: string[];
  last_reviewed_at?: string;
  limitations?: string[];
  limitations_zh?: string[];
}

export interface ConceptRecord {
  schema_version: "0.2";
  record_type: "concept";
  id: string;
  labels: ConceptLabels;
  tradition: Tradition;
  definition: ConceptDefinition;
  scope_notes?: string[];
  scope_notes_zh?: string[];
  passages?: Passage[];
  source_references: SourceReference[];
  interpretations: Interpretation[];
  comparisons: Comparison[];
  relations?: ConceptRelation[];
  questions?: GuideQuestion[];
  rights: ConceptRights;
  editorial: ConceptEditorial;
  version: string;
}

/* ---------------------------------------------------------------- paths --- */

export interface ComprehensionQuestion {
  id: string;
  prompt_zh: string;
  prompt_en: string;
  options: Array<{ id: string; zh: string; en: string }>;
  answer_id: string;
  explanation_zh: string;
  explanation_en: string;
}

export interface LearningStep {
  id: string;
  concept_id: string;
  title_zh: string;
  title_en: string;
  prompt_zh: string;
  prompt_en: string;
}

export interface LearningPath {
  schema_version: "0.1";
  record_type: "learning_path";
  id: string;
  title_zh: string;
  title_en: string;
  subtitle_zh: string;
  subtitle_en: string;
  tradition: Tradition;
  audience_zh: string;
  audience_en: string;
  duration_minutes: number;
  objectives_zh: string[];
  objectives_en: string[];
  steps: LearningStep[];
  before_question: ComprehensionQuestion;
  after_question: ComprehensionQuestion;
  editorial: ConceptEditorial;
  version: string;
}

/* ------------------------------------------------------------ dialogue --- */

export type ContributionType =
  | "question"
  | "correction"
  | "translation_note"
  | "alternative_reading";

export type ContributionStatus =
  | "submitted"
  | "in_review"
  | "changes_requested"
  | "accepted"
  | "declined";

export interface ReviewAction {
  at: string;
  actor: string;
  action: "submitted" | "approved" | "changes_requested" | "declined" | "note";
  note_zh?: string;
  note_en?: string;
}

export interface Contribution {
  id: string;
  concept_id: string;
  type: ContributionType;
  title: string;
  body: string;
  language: "zh" | "en";
  evidence: string;
  contributor: string;
  status: ContributionStatus;
  created_at: string;
  history: ReviewAction[];
  seed?: boolean;
}

/* ---------------------------------------------------------- benchmark --- */

export interface BenchmarkCase {
  id: string;
  question: string;
  locale: "zh" | "en";
  kind:
    | "grounded_answer"
    | "comparison"
    | "insufficient_evidence"
    | "false_equivalence_trap"
    | "citation_integrity";
  expected_concepts: string[];
  expected_citation_concepts: string[];
  should_abstain: boolean;
  note: string;
}
