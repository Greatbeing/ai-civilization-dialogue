# Human Questions / 人间问题

Last updated: 2026-12-15

## Why this layer exists

The atlas begins with concepts. Most people begin with a situation.

A reader who is not a specialist is unlikely to wake up wanting to know how *junzi* differs from *aretē*. They are more likely to be lying awake with a sentence such as: *I am not enough.* Or standing in a meeting after being interrupted for the third time. Or closing their phone and wondering what they are actually living for.

**Human Questions** is the ordinary-reader entry to East-West Commons. It is not a simplified encyclopedia, a self-help feed, or an AI oracle. It is a short editorial reading that:

1. starts from a concrete scene;
2. borrows two or three traditions, not all of them;
3. keeps one distinction that the reader can carry away;
4. shows the quotations and their limits;
5. leaves the deeper atlas as a voluntary next step.

The promise is: **plain language, deep sources, no forced consensus.**

## Launch set

Three readings are live at `/zh/questions` and `/en/questions`:

| # | Question | Lenses | Minutes |
| --- | --- | --- | ---: |
| 01 | 我为什么总觉得自己不够？ / Why do I never feel like enough? | 君子 · 无为 · 空 | 5 |
| 02 | 别人冒犯我，我该不该反击？ / When someone hurts me, should I hit back? | 恕 · 无为 · 慈悲 | 5 |
| 03 | 怎样才算好好生活？ / What would it mean to live well? | 仁 · 道 · 自然 | 6 |

Together they reuse eight of the twelve existing concept records. They add no new concept records, sources or factual claims. The corpus version is `0.2.0`.

## The format

Every reading follows the same structure:

- **A scene** in two short paragraphs. No abstract preamble.
- **Two or three lenses.** Each lens has:
  - a tradition and concept label;
  - a plain-language heading and two paragraphs;
  - one primary passage, its existing English translation and the passage's source;
  - a "carry this" takeaway;
  - an explicit "it does not mean" correction.
- **One distinction.** Three terms that look similar but lead somewhere different.
- **One practice.** A short writing or reflection prompt, with a care/safety note.
- **A closing.** No slogan, no promise of transformation.
- **Sources and limits.** A collapsed section listing the concepts, their source ledgers, rights status, the reading's editorial status and its limitations.

## Evidence rules

1. **No new sources.** A reading composes existing concept passages and their source ledgers. It does not introduce a quotation that is not already in an L1 record.
2. **Every section resolves.** The section's `concept_id` and `passage_id` must exist, and the passage's source must exist in that concept's ledger. `tests/questions.test.ts` enforces this.
3. **No hidden synthesis.** The reading may paraphrase and juxtapose; it may not claim that "the traditions agree." Each tradition keeps its own limits.
4. **No promotion.** All readings are `under_review` at L1. They inherit the limits of the underlying records and claim no specialist review.
5. **No therapy, law or safety advice.** The care notes are explicit. Where violence, abuse or persistent distress is involved, the reading directs the reader to real-world support and gives no safety plan.
6. **Bilingual parity.** Body arrays, scene paragraphs, takeaways and limitations are aligned by index and length; the test suite checks the alignment.

## Editorial workflow

1. Pick a question that ordinary readers actually ask, not a concept that needs marketing.
2. Choose two or three lenses that produce a real difference, not a decorative pair.
3. Draft the scene in plain language.
4. Draft each lens; cut every sentence that only sounds profound.
5. Add the "it does not mean" line before editing for beauty.
6. Verify the passage, translation note, source and rights status against the concept record.
7. Run `npm test` and `npm run audit:content`. The first checks bilingual parity, concept/passage resolution and L1 status; the second prints the reading in the content inventory and exits non-zero if any section points at a concept or passage that does not exist.
8. Test with 5–10 ordinary readers. Ask them to retell the distinction; rewrite if they cannot.
9. Publish at L1 with visible limits. Do not call it expert-reviewed.

## What "ordinary reader" means here

- No philosophy or religious-studies degree.
- Reading on a phone, often in a few minutes.
- Curious about a life question, not looking for a syllabus.
- Intelligent; do not confuse plain language with childish language.
- May disagree; the reading should leave room for that.

It does **not** mean "lowest common denominator." A reading can be short and still refuse a false equivalence.

## Measurement

The primary question is not "did they finish?" but:

> **Can the reader say, in their own words, one distinction they did not have before — and did it feel usable?**

For the first round:

- 20–30 ordinary readers across Chinese and English;
- a single comprehension prompt per reading;
- a short "was this useful / did it feel preachy?" check;
- 5–8 think-aloud sessions;
- rewrite before expanding the series.

Guardrails:

- no unsourced core claim;
- no claim of L2/L3/L4 without named review;
- no AI-generated published prose;
- no new readings until the three launch readings are tested.

## What this layer is not

- Not a replacement for the atlas or the comparison dossiers.
- Not a generic "Eastern wisdom" feed.
- Not a self-help program or a therapeutic intervention.
- Not an AI chat product.
- Not a claim that three traditions can be reduced to one answer.

## Roadmap for this layer

- **Now:** three readings, structural tests, static Pages rendering, search and sitemap integration.
- **Next:** reader testing; rewrite based on comprehension, not applause.
- **Then:** three more readings only if the first three clear the bar.
- **Later:** audio or printable reading-group editions only after the text works for ordinary readers.

The atlas can grow behind the scenes. The front door should stay small, clear and human.
