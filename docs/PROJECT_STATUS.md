# Project Status

Last updated: 2026-12-15

## Current stage

Working bilingual research preview. The web application, content records, grounded guide, learning paths and contribution review demo run from this repository. A static reading edition is built for GitHub Pages by `.github/workflows/pages.yml`; the repository's Pages site still needs to be enabled once in Settings before the workflow can deploy. The server edition (guide API, contribution review API) runs locally and still has no production hosting. No user accounts or production moderation system exists yet, and no record has completed specialist (L3) or community (L4) review.

## Shipped in code

### Web application (`apps/web`)

- Next.js 16 App Router, React 19 and Tailwind CSS 4 with a paper/ink design-token system.
- Bilingual routing (`/zh`, `/en`) with cookie- and `Accept-Language`-aware locale proxy, per-page metadata, hreflang alternates, Open Graph, sitemap, robots and a bilingual global 404.
- Command palette search (`⌘K`), theme toggle with no-flash inline script, responsive header and mobile menu, skip link.
- Pages: home, atlas index with tradition filters and text search, twelve concept records, **Comparison Room** index and fourteen comparison dossiers, three learning paths plus path runner, Thought Bridge console, Dialogue Commons, developer documentation, About.
- Concept records include definition, original passages with translation notes, interpretations, comparisons with required limits of analogy, source ledger with rights status, relations, editorial limits, sticky contents and previous/next paging.
- Comparison dossiers render each embedded comparison as a standalone reading: the owner record and comparandum side by side, aligned similarities, differences and a vermilion limits-of-analogy panel, the owner's source ledger, status and review metadata, a related-dossier rail, previous/next paging and a citation block (Chicago, BibTeX, permalink, `.bib` download).

### Content (`content/`)

- 12 concept records: 仁, 礼, 君子, 恕, 道, 无为, 自然, 有/无, 缘起, 空, 无我, 慈悲.
- 3 learning paths, each with an opening question, four steps and a closing question.
- 4 seed contributions demonstrating the review workflow.
- 30 benchmark cases, including 7 expected abstentions and 7 false-equivalence traps.
- Corpus version `0.1.0`, updated 2026-12-15.

### Guide and schema (`packages/`)

- `@ewc/content-schema` v0.2.0: TypeScript interfaces plus Draft 2020-12 JSON Schema. Comparisons require at least one limit of analogy; `target_concept_id` optionally links a comparandum to its own atlas record.
- `@ewc/ai-core`: deterministic bilingual text normalisation, lexical retrieval with direct-mention ordering, template composition, citation sealing, abstention reasons (`insufficient_evidence`, `evaluative_ranking`, `unsupported_request`) and a benchmark runner.
- `POST /api/guide`: validated, rate-limited, stateless JSON endpoint returning `GuideAnswer` with retrieval trace and corpus version. No external model or network call.

### Dialogue demo

- `POST /api/contributions` validates and stores a contribution.
- `POST /api/contributions/[id]/review` moves it to accepted, changes requested or declined with a required reason.
- Decisions preserve actor, timestamp and history in a local JSON file at `.data/contributions.json`.
- **This is not production moderation.** There is no authentication, abuse protection, durable hosted storage, multilingual moderator pool or appeals process.

## Verification evidence

- `npx vitest run` → 4 test files, 38 tests passing (content provenance, guide behaviour, comparison derivation, citation export).
- `npm run build` → production build succeeds; 79 static pages prerendered for both locales, including all fourteen comparison dossiers.
- `STATIC_EXPORT=1 NEXT_PUBLIC_STATIC_EXPORT=1 npm run build` (with `src/app/api` and `src/proxy.ts` removed, as in CI) → static export succeeds, 79 pages, root redirect, `404.html`, assets under the Pages base path.
- `npx tsc -p apps/web --noEmit` → no type errors.
- Manual HTTP checks: locale redirect, all primary routes including `/zh/compare`, `/en/compare` and comparison dossiers, guide POST, contribution create/review/validation, sitemap and security headers.
- No browser-based visual regression or formal accessibility audit has been performed.

## Known limits

- All concept and path records are L1 sourced drafts; limitations are listed per record.
- English renderings are project working translations, not published scholarly translations.
- Editorial limitation strings are stored in English; the Chinese interface uses a presentation-layer working translation.
- The guide is lexical, not semantic: paraphrases outside its bilingual alias and topic vocabulary may abstain. This is intentional but limits recall.
- The contribution store is file-based and single-desk; it must not be exposed publicly as-is.
- The GitHub Pages edition has no server: guide answers are composed in the browser, contribution submission and review are disabled, and the JSON API is not available there. The full server flow requires `npm run dev` or a Node host.
- The demo has no accounts, no persistence beyond the running instance, no analytics and no privacy policy for real user data.

## Remaining work

1. Specialist review (L3) of Classical Chinese glosses, Buddhist terminology, translation notes and all fourteen comparisons.
2. Recruit reviewers and run the pilot study described in `docs/MVP_SCOPE.md`; measure comprehension gain, citation use and trust.
3. Replace the local file store with authenticated, audited, durable moderation before any public contribution flow.
4. Complete accessibility, privacy, security, copyright and abuse-review checks.
5. Decide hosting for the **server** edition (the Pages edition is static only), plus domain, observability and a content release process before public launch.
6. Expand the corpus only as reviewer capacity allows; do not trade coverage for sourcing quality.

## Operating rule

Do not claim a feature is shipped because it appears in a roadmap or architecture document. Record a feature as shipped only after code exists, tests pass and behaviour has been verified.
