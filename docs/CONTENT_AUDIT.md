# Content audit — baseline

Generated: 2026-12-15  
Reproduce with: `npm run audit:content`

> This is an inventory of the repository records, not a scholarly review. It does not replace specialist reading of primary texts, translations or comparative scholarship.

## Summary

- Concepts: **12**
- Comparison records: **14**
- Source references: **52**
- Comparison targets linked to another atlas record: **1**; not linked: **13**
- Review levels: **L1 × 12**
- Explicit bilateral source arrays: **none** — the current schema has no left/right source fields.
- Human Question readings: **3**, each with **3** tradition sections, all **L1** and `under_review`

## Concepts

| ID | Label | Review | Sources | Passages | Interpretations | Comparisons |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| `concept-cibei` | 慈悲 / Compassion | L1 | 5 | 2 | 3 | 1 |
| `concept-dao` | 道 / The Way | L1 | 4 | 3 | 3 | 1 |
| `concept-junzi` | 君子 / Exemplary person | L1 | 4 | 3 | 3 | 1 |
| `concept-kong` | 空 / Emptiness | L1 | 5 | 2 | 3 | 2 |
| `concept-li` | 礼 / Ritual propriety | L1 | 4 | 3 | 4 | 1 |
| `concept-ren` | 仁 / Humaneness | L1 | 4 | 3 | 4 | 2 |
| `concept-shu` | 恕 / Reciprocity | L1 | 3 | 3 | 3 | 1 |
| `concept-wuwei` | 无为 / Noncoercive action | L1 | 4 | 3 | 3 | 1 |
| `concept-wuwo` | 无我 / Non-self | L1 | 6 | 2 | 3 | 1 |
| `concept-you-wu` | 有 / 无 / Being and non-being | L1 | 4 | 3 | 3 | 1 |
| `concept-yuanqi` | 缘起 / Dependent origination | L1 | 5 | 2 | 3 | 1 |
| `concept-ziran` | 自然 / Self-so | L1 | 4 | 3 | 3 | 1 |

## Comparisons

"Comparison sources" are the source ids attached to the comparison on the owning concept. "Target-record sources" are the source count on a linked atlas record, not sources explicitly attached to the comparison. **No comparison currently has separate owner-side and comparandum-side source sets.** Some source ledgers include scholarship about the comparandum tradition, but that is not the same as a structured bilateral evidence set.

| Comparison | Owner | Comparandum | Target record | Comparison sources | Target-record sources | Bilateral evidence |
| --- | --- | --- | --- | ---: | ---: | --- |
| `comp-cibei-caritas` | `concept-cibei` | Christian caritas / agapē | — (no atlas target) | 3 | 0 | not modelled |
| `comp-dao-logos` | `concept-dao` | Greek logos | — (no atlas target) | 3 | 0 | not modelled |
| `comp-junzi-gentleman` | `concept-junzi` | The English 'gentleman' | — (no atlas target) | 3 | 0 | not modelled |
| `comp-kong-nihilism` | `concept-kong` | Western nihilism (the denial of meaning, value or existence) | — (no atlas target) | 3 | 0 | not modelled |
| `comp-kong-wu` | `concept-kong` | Daoist wu (無, non-being/absence) | `concept-you-wu` | 3 | 4 | not modelled |
| `comp-li-etiquette` | `concept-li` | Modern 'etiquette' or 'manners' | — (no atlas target) | 3 | 0 | not modelled |
| `comp-ren-agape` | `concept-ren` | Christian agapē | — (no atlas target) | 3 | 0 | not modelled |
| `comp-ren-arete` | `concept-ren` | Aristotelian virtue (aretē) | — (no atlas target) | 3 | 0 | not modelled |
| `comp-shu-golden-rule` | `concept-shu` | The Golden Rule (Leviticus 19:18; Matthew 7:12; Hillel, Talmud Shabbat 31a) | — (no atlas target) | 3 | 0 | not modelled |
| `comp-wuwei-stoic` | `concept-wuwei` | Stoic acceptance (amor fati) and 'living according to nature' | — (no atlas target) | 3 | 0 | not modelled |
| `comp-wuwo-parfit` | `concept-wuwo` | Parfit's reductionism about personal identity (and Hume's bundle theory) | — (no atlas target) | 3 | 0 | not modelled |
| `comp-youwu-parmenides` | `concept-you-wu` | Parmenidean being and non-being | — (no atlas target) | 3 | 0 | not modelled |
| `comp-yuanqi-causation` | `concept-yuanqi` | Linear efficient causation (cause → effect) | — (no atlas target) | 3 | 0 | not modelled |
| `comp-ziran-nature` | `concept-ziran` | The modern concept of 'nature' (environment, wilderness, the non-human) | — (no atlas target) | 3 | 0 | not modelled |

## Human Questions

The three readings reuse existing atlas records and passages; they add no new concept records and no second source store.

| Reading | Question | Sections | Concepts | Review | Status |
| --- | --- | ---: | --- | --- | --- |
| `not-enough` | 我为什么总觉得自己不够？ / Why do I never feel like enough? | 3 | `concept-junzi`, `concept-wuwei`, `concept-kong` | L1 | under_review |
| `when-someone-hurts-me` | 别人冒犯我，我该不该反击？ / When someone hurts me, should I hit back? | 3 | `concept-shu`, `concept-wuwei`, `concept-cibei` | L1 | under_review |
| `a-good-life` | 怎样才算好好生活？ / What would it mean to live well? | 3 | `concept-ren`, `concept-dao`, `concept-ziran` | L1 | under_review |

`npm run audit:content` separates structural errors from advisory findings and exits non-zero on any structural error: a reading citing a concept or passage that does not exist, a comparison without a limit of analogy, or an unresolved comparison source id. Advisory findings — review level claims without a named reviewer, a reading marked `published` without reader testing, third-party rights not marked reviewed — are printed but do not fail the run. Today the structural block is empty.

## Findings

- No structural source errors or missing limits of analogy were found.
- All 12 records are L1 sourced drafts. None has a verifiable specialist (L3) or community (L4) review, a named reviewer, a review date or a recorded review scope.
- Allocation of 3 comparison sources per comparison does not establish that both traditions are independently evidenced.
- Thirteen comparisons point at a comparandum with no atlas record. A future bilateral comparison record needs a place for the comparandum's primary texts, translations and scholarship, not only the owner's source ledger.
- The one linked comparison (`comp-kong-wu`) has a target record with its own sources, but the comparison itself does not cite the target-side sources separately. It is therefore a candidate for the first schema migration and bilateral review, not evidence that the pattern is complete.

## Priority for the next content round

1. **`comp-kong-wu`** — already linked to `concept-you-wu`; make both source sets explicit and verify the Daoist primary text/translation independently.
2. **`comp-ren-agape`** — add Christian primary-text, translation and theological scholarship alongside the Confucian primary text and scholarship; record the limits of the analogy.
3. **`comp-shu-golden-rule`** — separate Jewish and Christian textual sources from Confucian sources; distinguish the negative and positive formulations.
4. **`comp-cibei-caritas`** — distinguish Buddhist compassion from Christian caritas/agapē with independent sources and tradition-internal debate.
5. Treat the remaining comparisons the same way before any L2 promotion.

## What this audit does not do

- It does not verify translation accuracy, original-text readings or scholarly consensus.
- It does not appoint reviewers or record expert sign-off.
- It does not add a bilateral evidence schema. The proposed `left_sources` / `right_sources` structure in the improvement plan is a design input, not implemented in `packages/content-schema`.
- It does not promote any record above L1.
- It does not measure whether a reading is comprehensible or useful to an ordinary reader. That requires the reader test described in [HUMAN_QUESTIONS.md](HUMAN_QUESTIONS.md).
