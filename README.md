<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
    <img src="brand/logo-primary.svg" alt="东西会客厅 · East-West Commons" width="420">
  </picture>
</p>

<p align="center">
  <strong>A place for the world to understand one another.</strong><br>
  <sub>An open, source-grounded commons for reading across traditions — beginning with a question, not a definition.</sub><br>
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

Cross-cultural reading usually arrives in fragments: a quotation stripped of its history, one translated word doing the work of two different ideas, a confident answer with no source behind it. This project builds the opposite — a small, traceable body of reading that starts from a question an ordinary person actually asks, borrows two or three traditions to answer it, and leaves their disagreement intact.

**This repository is the whole thing:** the readings, the atlas they point into, the app that renders both, and the editorial standards that govern them. It runs today as a bilingual research preview. Nothing here has been specialist-reviewed or reader-tested, and this page says so wherever it matters.

## Start here

Three readings, about six minutes each. One ordinary situation, two or three traditions, one distinction worth keeping.

| Reading | Lenses | The distinction it leaves |
| --- | --- | --- |
| **[Why do I never feel like enough?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/not-enough)** | 君子 the exemplary person · 无为 noncoercive action · 空 emptiness | **改善 / 证明 / 执取** — improve, prove, grasp |
| **[When someone hurts me, should I hit back?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/when-someone-hurts-me)** | 恕 reciprocity · 无为 noncoercive action · 慈悲 compassion | **反击 / 设界 / 报复** — retaliate, set a boundary, take revenge |
| **[What would it mean to live well?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/a-good-life)** | 仁 humaneness · 道 the way · 自然 self-so | **方向 / 模板 / 表演** — direction, template, performance |

Each one follows the same shape: a concrete scene → two or three views, left unreconciled → one real distinction → a short passage with a plain-language rendering → what this does *not* mean → a question you can carry → sources and limits, folded away at the end.

After five minutes you should be able to say the distinction in your own words and point to where it comes from. If you cannot, the reading has failed — [open an issue](https://github.com/Greatbeing/ai-civilization-dialogue/issues/new).

<sub>The live site is built from `main`. Pages added on this branch appear online once it is merged.</sub>

## What runs today

A working bilingual vertical slice, not a mockup and not a production service. Numbers match the site's own navigation.

- **00 · Questions (人间问题)** — the three readings above, in Chinese and English, each resolving every section to an existing concept record and one of its passages. No new sources are invented for the sake of readability.
- **01 · Atlas (文明图鉴)** — twelve sourced concept records from Confucian, Daoist and Buddhist thought: definition, original passages, translation notes, interpretations, comparisons with mandatory *limits of analogy*, a source ledger with rights status, and known limitations.
- **02 · Compare (对照)** — fourteen dossiers derived from the records themselves. Owner and comparandum side by side, then similarities, differences and a mandatory limits panel; citable permalink in Chicago and BibTeX.
- **03 · Bridge (思想桥)** — a grounded guide that answers only from the curated corpus. Deterministic retrieval and composition, no external model, no API keys. Every answer carries sealed citations and a retrieval trace, and abstains when evidence is thin or the question asks for a ranking.
- **04 · Paths (学习路径)** — three guided routes, each with an opening judgement question, four reading stops and a closing question; progress stays in the browser.
- **05 · Dialogue (对话公地)** — a contribution form and a reviewer desk with a submit → review → decision-history state machine. Writes are **fail-closed** without a server-configured operator credential. This is a single-desk demonstration, not moderation.

The reader's route is short on purpose: **entrance → question → reading → concept → comparison → bridge**. The atlas is the deeper layer, not a separate product.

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

**Static edition:** [greatbeing.github.io/ai-civilization-dialogue](https://greatbeing.github.io/ai-civilization-dialogue/) is generated by `.github/workflows/pages.yml`, and only `main` deploys it. Reading, the atlas, comparisons, search and citations are fully static; the guide runs the same deterministic logic in the browser; contributions are read-only because Pages has no server. The static build is the same source as the server app — only `src/app/api` and `src/proxy.ts` are removed for the export. Details: [deployment](docs/DEPLOYMENT.md) · [security boundaries](docs/SECURITY_BOUNDARIES.md).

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

- **Difference before equivalence.** A resemblance is not an identity. Every comparison carries a mandatory limits-of-analogy panel, and thirteen of the fourteen say plainly that the other side has no atlas record yet.
- **Provenance travels with the idea.** Sources are not a footer; they are part of the record. Translations are marked as working translations, not as scholarly ones.
- **No manufactured consensus.** Readings leave traditions disagreeing where they disagree. Where a question touches safety — the one about being hurt — the reading says so before it says anything else.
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

Every record is marked `under_review` at review level **L1**. Nothing here is scholarly, legal, medical or religious authority. We would rather be small and checkable than large and unverifiable: trust, usefulness and sustained participation are the things that must earn scale, not page views.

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
