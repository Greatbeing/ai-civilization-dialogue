# 东西会客厅 | East-West Commons

> **A global, AI-enabled commons for cross-civilizational understanding and dialogue.**  
> 一个让不同文明彼此理解、让世界共同参与建设的开放平台。

**东西会客厅（East-West Commons）** is the public-facing brand of this project. This repository is the collaborative research and engineering home for building it.

## Why this project

Language translation alone cannot resolve cultural misunderstanding. Ideas are shaped by history, institutions, religions, philosophical traditions and lived experience. A useful bridge must preserve those contexts while making ideas understandable across audiences.

We are building a platform where people can explore reliable cultural knowledge, compare concepts without flattening their differences, learn through AI-assisted explanations, and engage in respectful dialogue.

## Mission

Help people understand civilizations beyond stereotypes and language barriers; help knowledge travel with context; and invite developers, researchers, translators, educators and curious readers worldwide to build the commons together.

## Product pillars

1. **Civilization Atlas** — curated, sourced knowledge about traditions, historical contexts, people, texts and concepts.
2. **AI Thought Bridge** — audience-aware explanations and translations grounded in traceable sources, with uncertainty and conceptual differences made visible.
3. **Dialogue Commons** — moderated, multilingual conversations, questions, annotations and collaborative interpretation.
4. **Learning Paths** — structured journeys for readers with different backgrounds, languages and levels of prior knowledge.
5. **Open Developer Platform** — documented data models, APIs, tools and contribution workflows that let the global community extend the platform.

## Principles

- **Fidelity before fluency:** preserve the meaning, context and ambiguity of source materials.
- **Difference before equivalence:** comparisons must not turn resemblance into identity.
- **Plurality, not essentialism:** no civilization is internally uniform; avoid “East thinks X, West thinks Y” generalizations.
- **Dialogue, not propaganda:** support reciprocal inquiry, disagreement and correction.
- **Evidence and provenance:** cite sources, identify interpretive choices, distinguish fact from inference.
- **Human accountability:** AI assists; people remain responsible for scholarship, moderation and consequential editorial decisions.
- **Open by design, safe by practice:** welcome contributions while respecting privacy, copyright, security and community standards.

## Initial MVP

The first release will test one focused experience: **explore a curated concept, understand its source context, compare carefully selected perspectives, ask an AI guide for an audience-aware explanation, and submit a correction or contribution.**

The initial content scope will be deliberately small: selected concepts from the *Analects*, the *Daodejing* and Buddhist thought, alongside carefully sourced comparative materials. Expansion to additional Chinese and non-Chinese traditions will follow research quality and community capacity.

## Research preview: what runs today

The repository now contains a working, bilingual vertical slice of the MVP — not a mockup and not a production service.

**Start here — three readings, about six minutes each.** Each begins with a real scene rather than a concept, borrows two or three traditions, and leaves one distinction behind. They reuse the existing sourced records, keep the evidence folded at the end, and make no specialist-review claim.

| Reading | Lenses | The distinction it leaves |
| --- | --- | --- |
| **[Why do I never feel like enough?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/not-enough)**<br><sub>我为什么总觉得自己不够？</sub> | 君子 the exemplary person · 无为 noncoercive action · 空 emptiness | **改善 / 证明 / 执取** — improve, prove, grasp |
| **[When someone hurts me, should I hit back?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/when-someone-hurts-me)**<br><sub>别人冒犯我，我该不该反击？</sub> | 恕 reciprocity · 无为 noncoercive action · 慈悲 compassion | **反击 / 设界 / 报复** — retaliate, set a boundary, take revenge |
| **[What would it mean to live well?](https://greatbeing.github.io/ai-civilization-dialogue/en/questions/a-good-life)**<br><sub>怎样才算好好生活？</sub> | 仁 humaneness · 道 the way · 自然 self-so | **方向 / 模板 / 表演** — direction, template, performance |

If you cannot restate the distinction in your own words afterwards, the reading has failed — please [open an issue](https://github.com/Greatbeing/ai-civilization-dialogue/issues/new). The format, the evidence rules and the reader test are in [HUMAN_QUESTIONS.md](docs/HUMAN_QUESTIONS.md).

- **01 · Civilization Atlas** — twelve sourced concept records (Confucian, Daoist, Buddhist), each with definition, original passages, bilingual translation notes, interpretations, comparisons with explicit *limits of analogy*, a source ledger, editing status, review level and known limitations.
- **02 · Comparison Room** — fourteen dossiers derived from the records themselves (CMP—01…14). Each reads owner and comparandum side by side, then similarities, differences and a mandatory *limits of analogy* panel, with the owner's source ledger, status, related dossiers and a citable permalink (Chicago, BibTeX, `.bib`).
- **03 · Thought Bridge** — a grounded guide that answers only from the curated corpus. Deterministic retrieval and composition, no external generative model, no API keys. Every answer carries sealed citations, a retrieval trace, and abstains when evidence is thin or the request is an evaluative ranking.
- **04 · Learning Paths** — three guided routes with an opening judgement question, four reading stops, a closing question and browser-local progress.
- **05 · Dialogue Commons** — a contribution form plus a reviewer desk with a submit → review → decision-history state machine. The demo store is a local JSON file and is deliberately not production moderation. Contribution submission is unauthenticated in the local demo; review writes are **fail-closed** unless the server is configured with a single operator credential.
- **06 · Open developer surface** — documented JSON API (`POST /api/guide`), 30 internal grounding checks, bilingual sitemap, robots, locale proxy and static exports.

Explore it in the running app at `/zh` or `/en`. The ordinary-reader route is **question → reading → concept → comparison → bridge**; the atlas remains the deeper layer.

## Static GitHub Pages edition

A **static GitHub Pages edition is live** at [greatbeing.github.io/ai-civilization-dialogue](https://greatbeing.github.io/ai-civilization-dialogue/). Reading, atlas records, the Comparison Room, search, citations and learning paths are fully static. The Thought Bridge runs the same deterministic guide **in the browser** (still no external model); the Dialogue Commons shows seed decisions read-only because GitHub Pages has no server storage. The server edition runs locally with `npm run dev`; review writes there are closed until an operator sets `EWC_REVIEW_TOKEN` and `EWC_REVIEWER_ID`. See [deployment boundaries](docs/DEPLOYMENT.md) and [security boundaries](docs/SECURITY_BOUNDARIES.md).

The Pages build is produced by `.github/workflows/pages.yml` with `STATIC_EXPORT=1` and deploys **only from `main`**. `.github/workflows/ci.yml` runs typecheck, tests and a production build on every pull request and non-main branch push. The static build is the same source and content as the server app; only `src/app/api` and `src/proxy.ts` are removed for the export, and the guide selects its in-browser path at build time.

## Quickstart

Requires Node.js 20 or newer. No API keys or external services are needed.

```bash
npm install
npm run dev            # http://localhost:3000, /zh or /en, binds 0.0.0.0
npm test               # content, questions, guide, comparison, citation, security and API checks
npm run build          # production build, 87 prerendered routes
npm run typecheck
npm run audit:content  # 12-concept / 14-comparison / 3-reading inventory, non-zero on structural error
```

Review writes are disabled by default. For a local single-operator demonstration, copy `.env.example` to `.env.local` and set `EWC_REVIEW_TOKEN` and `EWC_REVIEWER_ID`; never commit real values. This is not user authentication.

The workspace:

```
apps/web                  Next.js 16 App Router · bilingual routes · paper/ink design tokens
packages/ai-core          retrieval · composition · citation sealing · abstention · benchmark
packages/content-schema   TypeScript types + Draft 2020-12 JSON Schema
content/                  12 concepts · 14 comparisons · 3 readings · 3 paths · corpus 0.2.0
docs/                     vision · editorial standards · audit · decision log · limits
```

See [the decision log](docs/DECISION_LOG.md) for the stack and grounding decisions.

## Workstreams

- Product discovery and user research
- Civilization studies and comparative philosophy
- Classical texts, translations and interpretation
- Intercultural communication and learning design
- AI grounding, retrieval, evaluation and safety
- Open-source engineering, documentation and community governance

## How to participate

The repository is open for global collaboration. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow, [docs/OPEN_SOURCE_GOVERNANCE.md](docs/OPEN_SOURCE_GOVERNANCE.md) for governance, and [LICENSES.md](LICENSES.md) for the software/content licence boundaries. Please do not submit third-party material unless its rights permit the proposed use and redistribution.

## Licences

- Software and schemas: [Apache-2.0](LICENSE).
- Original documentation and educational content: [CC BY 4.0](LICENSE-CONTENT.md).
- Third-party materials and brand assets are excluded unless a separate notice expressly says otherwise. See [the licence map](LICENSES.md).

## Project documents

- [Brand and positioning](docs/BRAND.md)
- [Product vision and strategy](docs/PRODUCT_VISION.md)
- [MVP scope and acceptance criteria](docs/MVP_SCOPE.md)
- [Content model](docs/CONTENT_MODEL.md)
- [Research and editorial standards](docs/RESEARCH_STANDARDS.md)
- [Technical architecture (provisional)](docs/TECHNICAL_ARCHITECTURE.md)
- [Deployment boundaries](docs/DEPLOYMENT.md)
- [Security boundaries](docs/SECURITY_BOUNDARIES.md)
- [Human Questions editorial standard](docs/HUMAN_QUESTIONS.md)
- [Content audit — baseline](docs/CONTENT_AUDIT.md)
- [Implementation report — plan §8](docs/IMPLEMENTATION_REPORT.md)
- [Implementation report — Human Questions](docs/IMPLEMENTATION_REPORT_QUESTIONS.md)
- [Open-source governance](docs/OPEN_SOURCE_GOVERNANCE.md)
- [License decision](docs/LICENSE_DECISION.md)
- [12-month roadmap](docs/ROADMAP.md)

## Status

**Stage:** working bilingual research preview.

| Running and checked | Not yet |
| --- | --- |
| Public web app, three bilingual readings, twelve curated records, fourteen dossiers, three learning paths, grounded guide with citations and abstention, contribution review workflow, JSON API | Ordinary-reader testing of the reading layer (the north-star measure), specialist (L3) review, community testing (L4) |
| 59 tests, content audit that fails on structural errors, typecheck, 87-route production build, static export | Accounts, production moderation, a hosted server deployment |
| Fail-closed review authorization, main-only Pages deployment, CI on every pull request, browser QA at 390 / 1280 / 1440 px | Bilateral evidence in the comparison schema, a completed accessibility/security audit |

Full detail, including open blockers and immediate next actions: [PROJECT_STATUS.md](docs/PROJECT_STATUS.md).

Every record is currently marked `under_review` at review level L1. Do not treat the preview as scholarly, legal, medical or religious authority. We prefer small, verifiable releases over promises of scale: trust, usefulness and sustained participation are the measures that must earn scale.

---

## 中文简介

东西会客厅是一个面向普通人、面向全球的开放阅读空间，致力于让不同文化背景的人跨越语言与认知壁垒，理解彼此的思想、历史与价值观。

我们从人真正会问的问题开始：[我为什么总觉得自己不够？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/not-enough)、[别人冒犯我，我该不该反击？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/when-someone-hurts-me)、[怎样才算好好生活？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/a-good-life)——每篇读本借两三个传统的眼光，留下一个可以带走的区分，再把来源与限制交给想继续深入的人。

平台不是简单翻译工具，也不是单向文化宣传渠道，而是由可核查的概念记录、短读本、AI 阅读向导、学习体验、公众纠错和全球开发者协作共同构成的开放项目。

**长期愿景：让文明之间的理解像知识一样自由流动。**
