<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
    <img src="brand/logo-primary.svg" alt="东西会客厅 · East-West Commons" width="420">
  </picture>
</p>

<p align="center">
  <strong>A place for the world to understand one another.</strong><br>
  <sub>Using AI to take down two walls: the wall of language, and the wall of what we assume a text is supposed to be.</sub><br>
  <sub><i>One unbroken corridor around a shared courtyard, returning to a single vermilion square — the passage every explanation comes back to.</i></sub>
</p>

<p align="center">
  <a href="README.zh-CN.md">中文</a> · <strong>English</strong>
</p>

<p align="center">
  <a href="https://github.com/Greatbeing/ai-civilization-dialogue/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Greatbeing/ai-civilization-dialogue/ci.yml?branch=main&label=verify&style=flat-square&labelColor=191712&color=4A6757" alt="CI"></a>
  <a href="https://github.com/Greatbeing/ai-civilization-dialogue/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/Greatbeing/ai-civilization-dialogue/pages.yml?branch=main&label=pages&style=flat-square&labelColor=191712&color=A3342B" alt="Pages"></a>
  <img src="https://img.shields.io/badge/stage-research%20preview%20%C2%B7%20L1-A3342B?style=flat-square&labelColor=191712" alt="Stage: research preview, L1">
  <a href="LICENSES.md"><img src="https://img.shields.io/badge/licence-Apache--2.0%20%2B%20CC%20BY%204.0-4A6757?style=flat-square&labelColor=191712" alt="Licence"></a>
</p>

---

## The conversation this began with

A few years ago I was talking with a well-read man from Europe about the *Analects*. He had opened it and put it down. Short sayings, no arguments, no system — as far as he was concerned, this was not philosophy, and Confucius did not deserve the name.

He was not being hostile. He simply had no way in. Nobody had told him that the book was put together by students after the teacher died, that its genre is not the treatise, that 仁 does not survive translation as the single word "benevolence", or that the question *is this philosophy?* depends on which philosophy you were taught first.

That last question is sharper than it looks. The Chinese word now used for "philosophy", 哲學, was coined by the Japanese scholar Nishi Amane to translate *philosophy*, first in print in 1874 — and he did not believe the East had any. The category arrived with its borders already drawn.

The failure in that conversation was not his, and it was not Confucius's. It was a failure of the **conditions for reading**: no context, a translation that had quietly dropped the argument, no way to see what the text was trying to do.

This project exists to rebuild those conditions.

## The two walls

Understanding breaks at two places. Translation only addresses the first.

**The wall of language.** Words do not map one to one. 仁 is not "benevolence". 道 is not "the Way". 礼 is not "ritual". A fluent translation that is subtly wrong is worse than a slow one that shows its seams.

**The wall of assumptions.** What a text is supposed to look like. What counts as an argument. Whether a thinker must have a system. Whether a tradition must justify itself in another tradition's vocabulary. These assumptions are rarely stated, so they are almost never examined — and they decide the verdict before the reading starts.

AI can help with both, but not the way it usually does. Asked to explain the *Analects*, a language model will produce something fluent, confident and smooth — and smooth is exactly the problem: it hands you the conclusion and hides the distance. Our use is narrower and less glamorous. Retrieve from a curated corpus. Show the passage in the original next to a plain rendering. Mark what is translation, what is interpretation, what is contested. Keep the source attached to the sentence. And when the evidence is thin, say so instead of guessing.

## A line this project does not cross

**We are not here to prove that Confucius was great.** We are here so that someone who has actually read him — with the context, the genre, the untranslatable words and the counter-readings in front of them — can decide for themselves.

If what we publish only works on people who already agree, it is not this project any more.

The same test runs the other way. A Chinese reader who closes the *Republic* after ten pages and concludes that Plato is mysticism deserves exactly the same help, and the same respect for their objection.

## Read one now

The front door is not a defence of any tradition. It is three ordinary questions, each read through two or three traditions, each leaving one distinction behind.

| Reading | Lenses | The distinction it leaves |
| --- | --- | --- |
| **[Why do I never feel like enough?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/not-enough)** | 君子 the exemplary person · 无为 noncoercive action · 空 emptiness | **改善 / 证明 / 执取** — improve, prove, grasp |
| **[When someone hurts me, should I hit back?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/when-someone-hurts-me)** | 恕 reciprocity · 无为 noncoercive action · 慈悲 compassion | **反击 / 设界 / 报复** — retaliate, set a boundary, take revenge |
| **[What would it mean to live well?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/a-good-life)** | 仁 humaneness · 道 the way · 自然 self-so | **方向 / 模板 / 表演** — direction, template, performance |

About six minutes each. After reading, you should be able to say the distinction in your own words and point to where it comes from. If you cannot, the reading has failed — [open an issue](https://github.com/Greatbeing/ai-civilization-dialogue/issues/new).

<sub>The live site is built from `main`; pages added on a branch appear once it is merged.</sub>

## What runs today

A working bilingual vertical slice. Not a mockup, not a production service.

- **00 · Questions (人间问题)** — the three readings above, in Chinese and English. Every section resolves to an existing concept record and one of its passages; no source is invented for the sake of readability.
- **01 · Atlas (文明图鉴)** — twelve sourced concept records from Confucian, Daoist and Buddhist thought: definition, original passages, translation notes, competing interpretations, comparisons with mandatory *limits of analogy*, a source ledger with rights status, and known limitations. This is where a question like *is the Analects philosophy?* is actually argued, with sources on the table.
- **02 · Compare (对照)** — fourteen dossiers derived from the records. Owner and comparandum side by side, then similarities, differences and a limits panel; thirteen of them say plainly that the other side has no atlas record yet.
- **03 · Bridge (思想桥)** — the grounded guide. Deterministic retrieval and composition over the curated corpus, no external model, no API keys. Sealed citations, a retrieval trace, and abstention when evidence is thin.
- **04 · Paths (学习路径)** — three guided routes: an opening judgement question, four reading stops, a closing question. Progress stays in the browser.
- **05 · Dialogue (对话公地)** — a contribution form and a reviewer desk. Writes are fail-closed without a server-configured operator credential. A single-desk demonstration, not moderation.

The reader's route is short on purpose: **entrance → question → reading → concept → comparison → bridge**.

## Run it

Node.js 20.9 or newer. No API keys, no external services, no paid resources.

```bash
npm install
npm run dev            # http://localhost:3000 — /zh or /en
npm test               # 59 tests: content, questions, guide, citations, security
npm run build          # production build, 87 prerendered routes
npm run typecheck
npm run audit:content  # inventory + structural content checks (non-zero on error)
```

Review writes are off by default. For a single-operator demonstration, copy `.env.example` to `.env.local` and set `EWC_REVIEW_TOKEN` and `EWC_REVIEWER_ID`; never commit real values. This is a shared operator token, not user authentication.

**Static edition:** [greatbeing.github.io/ai-civilization-dialogue](https://greatbeing.github.io/ai-civilization-dialogue/) is generated by `.github/workflows/pages.yml`, and only `main` deploys it. Reading, the atlas, comparisons, search and citations are fully static; the guide runs the same deterministic logic in the browser; contributions are read-only there. The static build is the same source as the server app — only `src/app/api` and `src/proxy.ts` are removed for the export. Details: [deployment](docs/DEPLOYMENT.md) · [security boundaries](docs/SECURITY_BOUNDARIES.md).

## How it is put together

```
apps/web                  Next.js 16 · App Router · bilingual routes · paper/ink design tokens
packages/ai-core          retrieval · composition · citation sealing · abstention · benchmark
packages/content-schema   TypeScript types + Draft 2020-12 JSON Schema
content/                  12 concepts · 14 comparisons · 3 readings · 3 paths · corpus 0.2.0
docs/                     vision · editorial standards · audit · decision log · limits
tests/                    content integrity, bilingual parity, grounding, security
```

Content is data, not markup: records are versioned, checked against a schema, and rendered by routes that cannot invent a source. The stack and grounding decisions are recorded one by one in the [decision log](docs/DECISION_LOG.md).

## What this refuses to do

- **Difference before equivalence.** A resemblance is not an identity. Every comparison carries a mandatory limits-of-analogy panel.
- **Provenance travels with the idea.** Sources are not a footer; they are part of the record. Translations are marked as working translations, not as scholarly ones.
- **No manufactured consensus.** Readings leave traditions disagreeing where they disagree. The one about being hurt puts safety first, before any classical text.
- **AI as assistant, never authority.** The guide composes from the corpus and abstains when it cannot. It does not generate a fluent answer and hope.
- **Ordinary readers are not a simplified audience.** Plain language, not shallow language. The distinction is the product; the scholarship is what makes it trustworthy.

It is not a translation engine, a universal encyclopedia, a debate arena tuned for outrage, or a channel for one civilization to explain another.

## Status

| Running and checked | Not yet |
| --- | --- |
| Bilingual app, three readings, twelve records, fourteen dossiers, three paths, grounded guide, citation export, search, sitemap | Ordinary-reader testing of the readings (the north-star measure) |
| 59 tests, content audit that fails on structural errors, typecheck, 87-route production build, static export | Specialist (L3) review with named reviewers, scope and dates |
| Fail-closed review writes, main-only deployment, CI on every pull request | Accounts, roles, durable moderation, hosted server edition |
| Browser QA at 390 / 1280 / 1440 px | Accessibility audit with assistive technology; security and copyright review |

Every record is marked `under_review` at review level **L1**. Nothing here is scholarly, legal, medical or religious authority. We would rather be small and checkable than large and unverifiable.

## Take part

The work needs several kinds of people, and not all of them write code:

- **Readers** — read one of the three readings and tell us where it lost you. That is currently the most valuable contribution the project can receive.
- **Researchers and translators** — Classical Chinese glosses, Buddhist terminology, translation notes, comparative sources.
- **Educators and learning designers** — whether the format actually teaches, and how to test that.
- **Engineers** — retrieval quality, accessibility, evaluation, the contribution and review pipeline.
- **Reviewers** — the L3 step that would let a record leave L1.

Start with [CONTRIBUTING.md](CONTRIBUTING.md), the [editorial standard for the readings](docs/HUMAN_QUESTIONS.md), and [governance](docs/OPEN_SOURCE_GOVERNANCE.md). Please do not submit third-party material unless its rights permit the proposed use and redistribution.

<details>
<summary><strong>Project documents</strong></summary>

- [Product vision and strategy](docs/PRODUCT_VISION.md)
- [Brand and positioning](docs/BRAND.md)
- [MVP scope and acceptance criteria](docs/MVP_SCOPE.md)
- [Human Questions editorial standard](docs/HUMAN_QUESTIONS.md)
- [Content model](docs/CONTENT_MODEL.md)
- [Research and editorial standards](docs/RESEARCH_STANDARDS.md)
- [Content audit — baseline](docs/CONTENT_AUDIT.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Deployment boundaries](docs/DEPLOYMENT.md)
- [Security boundaries](docs/SECURITY_BOUNDARIES.md)
- [Verified project status](docs/PROJECT_STATUS.md)
- [Roadmap](docs/ROADMAP.md)
- [Decision log](docs/DECISION_LOG.md)
- [Implementation report — Human Questions](docs/IMPLEMENTATION_REPORT_QUESTIONS.md)
- [Implementation report — verification and delivery](docs/IMPLEMENTATION_REPORT.md)
- [Open-source governance](docs/OPEN_SOURCE_GOVERNANCE.md)

</details>

## Licence

Software and schemas under [Apache-2.0](LICENSE); original documentation and educational content under [CC BY 4.0](LICENSE-CONTENT.md). Third-party material and brand assets are excluded unless a separate notice says otherwise — see [the licence map](LICENSES.md).

<p align="center"><sub>东西会客厅 · 回廊 — built in the open, and honest about how far it has actually got.</sub></p>
