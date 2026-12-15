# Decision Log

This log records important product, research, architecture and governance decisions. Add a dated entry when a decision changes project direction or creates a long-lived constraint.

## D-001 — Use East-West Commons as the working English brand
- Status: Proposed
- Decision: Use 东西会客厅 as the Chinese public-facing brand and East-West Commons as the working English name; retain ai-civilization-dialogue as the repository name.
- Rationale: The Chinese name carries the East/West and shared-conversation meanings; Commons communicates a shared, stewarded resource.
- Revisit when: User research and native-speaker testing are available.

## D-002 — Start with a focused concept-learning journey
- Status: Accepted for MVP planning
- Decision: The initial product journey is discover → orient → read → compare → ask → verify → contribute.
- Rationale: It tests the platform's unique value without prematurely building a general social network or unrestricted chatbot.
- Revisit when: Pilot research demonstrates a materially better first-use journey.

## D-003 — Keep knowledge provenance separate from AI output
- Status: Accepted for MVP planning
- Decision: Canonical source records and reviewed interpretations are stored separately from AI-generated explanations.
- Rationale: Supports traceability, correction, evaluation and human accountability.
- Revisit when: Data model implementation exposes specific limitations.

## D-004 — Approve dual licensing and public repository launch
- Status: Completed — 2026-12-15
- Decision: Apply Apache-2.0 to original software and schemas; apply CC BY 4.0 to original project documentation and educational/editorial content; keep third-party materials and brand assets separately identified. Change repository visibility from Private to Public.
- Rationale: Establish clear reuse terms and enable worldwide developer collaboration while preserving third-party rights and project-brand boundaries.
- Evidence: Licence files and scope map committed; GitHub repository visibility verified as public.
