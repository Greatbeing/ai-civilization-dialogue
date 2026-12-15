# MVP Scope: The First Useful Release

## Product hypothesis
A reader with little prior knowledge can understand one important concept from another tradition better when a single experience combines source context, multiple interpretations, careful comparison, an AI guide grounded in curated materials and a way to ask or correct.

## Primary journey
0. Optionally start from a Human Question — a real-life situation rather than a concept — and leave with one distinction.
1. Discover a concept, text, question or learning path.
2. Orient through a plain-language introduction, tradition, period, source and scope.
3. Read source context, permitted original passages and translation variants.
4. Compare similarities, differences, limits of analogy and open questions.
5. Ask an AI guide for an introductory or advanced explanation.
6. Verify the source references used in the answer.
7. Submit a question, correction, alternative interpretation or translation note.

## Must-have features

### A. Curated concept pages
Each page includes concept name and transliteration; tradition, historical period and school/context; short and expanded explanations; primary-source references; translation information; interpretive disagreements; carefully qualified comparisons; editorial status and revision history.

### B. Grounded AI guide
- Answers from approved, versioned sources for the pilot.
- Shows supporting sources.
- Separates source claims from interpretation and analogy.
- Discloses disagreement and uncertainty.
- Offers introductory and deeper-study levels.
- Abstains when evidence is insufficient.

### C. Contribution workflow
Users submit a correction or question with supporting evidence. Contributions enter a review queue and are not automatically published. Reviewers accept, request changes or reject with reasons. Material editorial changes are traceable.

### D. Multilingual foundation
Chinese and English interface/content for the pilot. Preserve original language where available. Show translation status and attribution. Do not machine-translate contested concepts without review.

### E. Trust and accessibility
Responsive web experience, keyboard navigation, semantic structure, clear citations, editorial status, AI disclosure and a feedback/reporting route.

## Explicit non-goals
- Open-ended AI chat over the entire internet.
- Automated publication of AI-generated scholarship.
- Full social network, private messaging or follower systems.
- Unmoderated user-generated content.
- Reproduction of copyrighted translations without permission.
- Broad coverage of every tradition at launch.
- Complex personalization or gamification.

## Pilot content
Target approximately 12–20 reviewed concepts only if reviewer capacity permits. Candidate themes:
- Confucian: ren (仁), li (礼), junzi (君子), shu (恕).
- Daoist: dao (道), wuwei (无为), ziran (自然), you/wu (有/无).
- Buddhist: dependent origination, emptiness, compassion, non-self.

These are candidates, not settled definitions. Identify Buddhist school, textual context and historical layer rather than treating Buddhism as a single voice.

## Acceptance criteria
- A new user completes the primary journey without team assistance.
- Every published concept has traceable source records and editorial status.
- AI answers are grounded in the approved pilot corpus and provide usable source references.
- Insufficient evidence results in a limitation or abstention.
- Reviewers can process contributions and preserve decision history.
- Chinese and English users can navigate the same core concepts and see language-specific editorial status.
- No copyrighted source text is published without a documented rights basis.
- Basic accessibility, privacy, security and abuse-reporting checks pass.

## Implementation status (2026-12-15)

| MVP requirement | Status in the research preview |
| --- | --- |
| Human Questions entry layer | Implemented: three bilingual 5–6 minute readings at `/questions`, each composed from existing concept records. All L1; not yet tested with ordinary readers. |
| Curated concept pages | Implemented for 12 records; all at L1 editorial review, none at specialist review. |
| Grounded AI guide | Implemented as deterministic retrieval + composition with citation validation and abstention. No generative model is used. |
| Contribution workflow | Implemented as a demo state machine persisted to a local JSON file. Submission is unauthenticated; review writes are fail-closed unless the server operator configures `EWC_REVIEW_TOKEN` and `EWC_REVIEWER_ID`. No accounts, roles, appeals or production moderation. |
| Multilingual foundation | Implemented: zh/en routes, records, navigation, editorial metadata and a locale proxy. |
| Trust and accessibility | Implemented: status badges, source ledger, AI disclosure, keyboard search palette, semantic headings, skip link. A formal accessibility audit has not been run. |
| New user completes the journey unaided | **Not yet tested.** Requires the pilot study described under Validation. |
| Bilateral comparison evidence | **Incomplete.** Fourteen comparisons each have one source list on the owner record; no comparison has separate comparandum-side primary texts, translations and scholarship. See `docs/CONTENT_AUDIT.md`. |
| Security, privacy and abuse checks | **Incomplete.** Review writes fail closed and the static/server boundary is documented, but the demo store, public contribution write, rate limiting and hosting model are not production-grade. No external audit. |

## Validation
Test with readers familiar and unfamiliar with each tradition, bilingual readers, translators and people from distinct cultural or educational backgrounds. Measure task completion, comprehension gain, misinterpretations, citation use, perceived fairness and trust.

For the Human Questions layer, run 20–30 ordinary readers (Chinese and English) through a short reading, ask them to retell the key distinction, and check whether it felt useful, preachy or condescending. Rewrite before adding a fourth reading. See `docs/HUMAN_QUESTIONS.md`.

Proceed to broader beta only if learning value is demonstrated and the review process is sustainable.
