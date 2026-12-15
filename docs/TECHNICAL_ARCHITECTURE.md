# Technical Architecture (Provisional)

## Status
This is a decision framework, not a final technology mandate. The repository currently contains product documentation rather than an application. Validate the core learning journey before investing in broad infrastructure.

## 1. Architecture goals
- Reliable source provenance and versioned content.
- Clear boundary between curated knowledge and AI output.
- Chinese/English support from the data model onward.
- Search and retrieval that can explain source selection.
- Human review and correction workflows.
- Accessible, responsive web delivery.
- Exportability and low vendor lock-in.
- Small operational footprint for an early pilot.

## 2. Recommended first architecture
Start with a modular monolith rather than microservices:
- Responsive web application.
- Application/API layer for identity, content, search, AI explanations and contributions.
- Relational database for content, provenance, users, revisions and workflow states.
- Database full-text search first; vector retrieval only when evaluation shows it is needed.
- Provider-neutral AI gateway with retrieval, citation formatting, moderation and abstention.
- Background jobs only for indexing, evaluations or imports that require them.
- Structured logging, error/latency/cost tracking and personal-data minimization.

## 3. Candidate stack
Subject to a short technical spike:
- TypeScript for shared types and application logic.
- Next.js or another mature React framework for the web experience.
- PostgreSQL for relational content and provenance.
- Supabase may be evaluated for managed PostgreSQL, authentication and storage if existing configuration and security are verified.
- Provider adapter for AI models.
- OpenTelemetry-compatible instrumentation where useful.

Do not provision paid services or migrate existing production systems during this documentation phase. Existing cloud resources may be assessed separately; never commit secrets.

## 4. Logical modules
1. Content: texts, passages, translations, concepts and interpretations.
2. Provenance: citations, rights, editions and version history.
3. Comparison: comparison records and explicit non-equivalence notes.
4. Learning: paths, lessons, reading levels and comprehension checks.
5. Assistant: retrieval, prompt/workflow versions, generation and abstention.
6. Community: contributions, reports, moderation and appeals.
7. Identity: accounts, consent, roles and privacy controls.
8. Analytics: privacy-conscious product and learning measurements.

These are logical boundaries, not separate deployable services.

## 5. AI answer pipeline
1. Parse intent, language and audience level.
2. Retrieve only approved or explicitly labeled material.
3. Retain source IDs, versions and passage anchors.
4. Generate an answer that separates source, interpretation, analogy and uncertainty.
5. Validate citations against retrieved records.
6. Apply safety, privacy and abuse checks.
7. Return answer with citations and uncertainty—or abstain.
8. Collect optional feedback and route factual corrections to human review.

The model must not have unrestricted write access to canonical content.

## 6. Security and privacy
- Least-privilege roles and server-side authorization.
- Secrets only in secret managers/environment variables.
- Independently test row-level access rules.
- Data minimization, retention limits and deletion/export procedures.
- Rate limits and abuse protection.
- Audit logs for editorial and administrative changes.
- No training on private user content without explicit informed consent.
- Threat modeling before public user accounts or open contributions.

## 7. Evaluation before launch
Create a bilingual benchmark with source-grounded questions, translation ambiguity, false-equivalence traps, contested interpretations, insufficient-evidence cases, citation integrity tests and adversarial prompts.

Track answer correctness, citation precision, unsupported-claim rate, abstention quality, latency and cost. Human-review sampled outputs before increasing traffic.

## 8. Proposed repository layout
- docs/: product, research, governance and architecture.
- research/: civilization studies and intercultural communication.
- translations/: Chinese-English and English-Chinese work.
- evaluation/: benchmarks and rubrics.
- apps/web/: web app, after stack decision.
- packages/content-schema/: shared content schema, when needed.
- packages/ai-core/: provider-neutral AI logic, when needed.

## 9. Architecture decision gate
Before scaffolding code, complete a short technical spike, verify security of intended cloud resources, test the content schema against at least three real concept entries, and evaluate retrieval against a small benchmark. Then lock framework, hosting and vector-search choices.
