# Implementation report — Human Questions layer (普通人-first increment)

Date: 2026-12-15
Branch: `arena/7cd2f371-ai-civilization-dialogue`
Predecessor: [Implementation report — plan §8 minimum package](IMPLEMENTATION_REPORT.md)

This round adds a reader-facing front door to the existing atlas: three bilingual five-to-six-minute readings under 「人间问题 / Questions We Live By」, each starting from an ordinary situation and reusing concept records and passages that already exist. It adds **no new concept records, no new source store and no new review level**. Everything stays L1 and `under_review`.

## 1. What changed

### Content

- `content/questions/{not-enough,when-someone-hurts-me,a-good-life}.json` — three readings, zh/en in the same record, every section pointing at an existing `concept_id` + `passage_id`:

  | Reading | Question | Lenses | Distinction |
  | --- | --- | --- | --- |
  | `not-enough` | 我为什么总觉得自己不够？ / Why do I never feel like enough? | 君子 · 无为 · 空 | 改善 / 证明 / 执取 |
  | `when-someone-hurts-me` | 别人冒犯我，我该不该反击？ / When someone hurts me, should I hit back? | 恕 · 无为 · 慈悲 | 反击 / 设界 / 报复 (safety-first note) |
  | `a-good-life` | 怎样才算好好生活？ / What would it mean to live well? | 仁 · 道 · 自然 | 方向 / 模板 / 表演 |

- Fixed structure per reading: 具体场景 → 两种/三种看法（不强行调和）→ 一个真正的区分 → 短原典 + 平实翻译 → 「这并不意味着……」→ 一个可带走的问题/动作 → 折叠的来源与限制.
- `CORPUS_VERSION` `0.1.0` → `0.2.0`.

### Schema and library

- `packages/content-schema/src/index.ts`: `HumanQuestion`, `HumanQuestionSection`, `HumanQuestionDistinction`, `HumanQuestionPractice`, bilingual editorial fields. Section text is `string[]` (paragraphs), not Markdown.
- `content/src/index.ts`: `humanQuestions`, `getHumanQuestion`, so pages and tests read one source of truth.
- `apps/web/src/lib/questions.ts`: question → atlas resolution (concept labels, passage text, source inheritance from the concept record), reading order, prev/next, counts.

### Pages

- `/[locale]/questions` — index: one featured reading, a compact list, a short explanation of the format, and a plain statement that these are editorial L1 readings.
- `/[locale]/questions/[slug]` — reader: scene, lenses, distinction, passage with plain-language rendering, 「这并不意味着」, takeaway, and a `<details>` block with sources, rights status and limits. `Article` JSON-LD, canonical URL, prev/next, and a 「提交内容复核」 / 「Submit a content review」 link to the GitHub issue template.
- Home: a new section 00 above the atlas entry, plus the entrance CTA 「从一个问题开始」. `entry-stage.tsx` takes a `primaryHref` prop; passing `/atlas` restores the previous behaviour.
- Site surfaces: `lib/site.ts` navigation, `lib/search.ts` + `components/search-palette.tsx` (questions are searchable in both locales), `app/sitemap.ts`, `components/footer.tsx`.

### Verification and tooling

- `tests/questions.test.ts` (9 tests): bilingual parity, section→concept→passage resolution, L1/`under_review` status, no invented sources, stable reading order, and presence in the bilingual search index. Test suite: **59 tests, 6 files**.
- `scripts/audit-content.mjs`: new `## Human Questions` inventory section plus structural checks. A reading that cites an unknown concept or passage id now **exits non-zero**; a review-level or `published` claim without support is an advisory finding. The concept/comparison baseline (12 / 14 / 52 / 1 linked) is unchanged.

### Documentation

- New: `docs/HUMAN_QUESTIONS.md` (why the layer exists, launch set, format, six evidence rules, editorial workflow, reader-test design and guardrails, what it is not, roadmap for the layer).
- Refreshed: `README.md`, `docs/PROJECT_STATUS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/CONTENT_AUDIT.md`; `docs/DECISION_LOG.md` gained **D-013** (question-first front door), with the revisit trigger at 20–30 reader responses.

## 2. Verification

All commands were run locally on 2026-12-15.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed, no errors |
| `npm test` | **6 files, 59 tests passed** |
| `npm run build` | Passed; 87/87 routes prerendered (83 pages plus `_not-found` and three metadata routes) |
| Static export (`STATIC_EXPORT=1 NEXT_PUBLIC_STATIC_EXPORT=1`, API routes / proxy / dialogue `force-dynamic` removed in a scratch copy, then restored) | Passed; 86 HTML files, question index and all six reading routes present, Pages base-path assets correct, sitemap includes question URLs |
| `npm run audit:content` | Exit 0; 12 concepts, 14 comparisons, 52 sources, 1 linked target, 3 readings × 3 sections. Structural block empty |
| Audit failure path | Injected an unknown `passage_id` in a temp copy → exit 1, structural error printed |
| Browser QA, static export served with the Pages base path | `/zh`, `/zh/questions`, `/en/questions`, `/zh/questions/not-enough`, `/zh/questions/when-someone-hurts-me`, `/en/questions/a-good-life` at 1280 / 1440 / 390 px: no console errors, no horizontal overflow, header nav fits, 7 question links on the home page |

Not verified in this environment:

- **Reader comprehension.** No ordinary reader has read the three readings. The layer's north star — a reader restating the distinction in their own words after five minutes and finding it useful — is untested.
- **Specialist review.** No named reviewer has checked glosses, translations or the framing of the distinctions. The readings are L1 editorial work.
- **Tone across audiences.** Chinese and English were written in parallel, not translated; whether they land the same way for readers in each language is a reader-test question.
- **Live Pages deployment** of this branch (requires merge to `main`).
- **Screen-reader and keyboard pass by a person using assistive technology.** Automated markup checks only.

## 3. What this is not

- Not a new content type competing with the atlas. The 12 concepts and 14 comparisons remain the deep layer; the readings are a front door that always points back into it.
- Not expert-reviewed, not a curriculum, not therapy, legal or medical advice.
- Not a claim that the format works. Three readings written by one editor are a hypothesis with a test attached, not evidence.

## 4. Next

1. Reader test with 20–30 ordinary people, zh and en; retell-the-distinction prompt; record verbatim responses and rewrite before adding a fourth reading (`docs/HUMAN_QUESTIONS.md` §Measurement).
2. Specialist review of the three readings together with their concept records.
3. Add internal links from each concept page back to the readings that use it, so the front door and the deep layer are mutually reachable.
