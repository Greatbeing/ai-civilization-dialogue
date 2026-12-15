# Implementation report — plan §8 minimum package

Date: 2026-12-15  
Branch: `arena/7cd2f371-ai-civilization-dialogue`  
Plan: `east-west-commons-improvement-plan.md` (attached in the task)

This round implements the plan's §8 "minimum package": verification and CI, main-only deployment, fail-closed review writes, deployment/security boundaries, a status refresh and a content inventory. It does **not** claim the broader P1/P2/P3 work in the plan, and it does not promote any content above L1.

## 1. What changed

### Review authorization

- Added `apps/web/src/lib/review-auth.ts` with a single, explicit policy:
  - `EWC_REVIEW_TOKEN` and `EWC_REVIEWER_ID` must both be non-empty server-side values, otherwise review writes are unavailable (`503 review_unavailable`).
  - With both configured, the endpoint requires `Authorization: Bearer <token>`; the supplied and expected values are hashed with SHA-256 and compared with `timingSafeEqual`.
  - The recorded actor is always `EWC_REVIEWER_ID`. A body `actor` is never read.
  - The helper is server-only (`node:crypto`) and is not imported by client components.
- Hardened `apps/web/src/app/api/contributions/[id]/review/route.ts`:
  - Authorization runs before body parsing, so an unauthenticated caller cannot probe validation or existence.
  - Denied attempts log `review_write_denied` (id, reason, timestamp, no credential); accepted writes log `review_write` (id, actor, resulting status, timestamp).
  - Every response, including errors, sets `Cache-Control: no-store`.
- Removed the `actor = "编辑台"` default from `reviewContribution`; a blank actor now throws `ACTOR_REQUIRED`.
- `GET /api/contributions` now reports `capabilities: { review_writes, contribution_writes, durable_storage }` and a note that review writes are fail-closed and submissions are unauthenticated/local-only.
- The dialogue page passes `reviewWritesEnabled` from `reviewWritesConfigured()` into `ContributionStudio`. The studio:
  - shows a closed-state banner and `审校写入关闭` / `Review writes closed` when unconfigured;
  - shows the configured-state banner and a session-only operator-token password field;
  - disables review actions until a token is present, and explains why;
  - sends the token as a bearer header, never stores it in `localStorage` or cookies, and never sends a body actor;
  - updates the demo-boundary copy in both languages.

This is a **single-operator bridge**, not user authentication. It has no accounts, roles, revocation, reviewer separation, appeals or tamper-evident audit storage. The local review queue remains a demo.

### CI and deployment

- Added `.github/workflows/ci.yml`: pull requests and non-main branch pushes run `npm ci`, typecheck, tests and a production build, with `contents: read` and per-ref concurrency. PRs do not publish.
- Rewrote `.github/workflows/pages.yml`:
  - triggers only on `push` to `main` and manual dispatch;
  - the build job and deploy job both guard on `github.ref == 'refs/heads/main'`, so a manual dispatch from a feature branch neither builds nor uploads a Pages artifact;
  - runs typecheck and tests before the static build;
  - removes `src/app/api` and `src/proxy.ts` only in the ephemeral workspace, removes the dialogue page's `force-dynamic` export there, builds with `STATIC_EXPORT=1` / `NEXT_PUBLIC_STATIC_EXPORT=1` / the Pages base path, writes `.nojekyll`, checks `index.html` and `404.html`, then uploads and deploys.
- The repository environment `github-pages` already has a custom branch policy allowing **`main`** (`gh api .../deployment-branch-policies` returned one policy, name `main`). No environment change was made.
- Branch protection requiring the `verify` check is a GitHub repository setting. The available integration token returned `403 Resource not accessible by integration` when reading branch protection, so this round cannot verify or enable it. This is recorded as an administrative follow-up, not claimed as done.

### Documentation and inventory

- Added `docs/DEPLOYMENT.md`: static-vs-server capability table, main-only release policy, env contract, verification commands, and explicit non-claims.
- Added `docs/SECURITY_BOUNDARIES.md`: review authorization policy, contribution/guide limits, secret handling, remaining work before public contribution flows.
- Added `docs/CONTENT_AUDIT.md` and `scripts/audit-content.mjs` (`npm run audit:content`): repeatable inventory of concepts, comparisons, sources, linked targets and missing bilateral evidence.
- Updated `docs/PROJECT_STATUS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/MVP_SCOPE.md`, `docs/ROADMAP.md`, `docs/DECISION_LOG.md` (D-011, D-012) and `README.md`.
- Added `.env.example` with empty `EWC_REVIEW_TOKEN` / `EWC_REVIEWER_ID` and a non-production warning. `.gitignore` already ignores `.env*` except the example.
- Added `tests/security.test.ts` and route-level tests for review authorization, invalid decisions, contribution validation and guide validation.
- Rewrote `vitest.config.mts` with `@/`, `@ewc/ai-core`, `@ewc/content-schema` and `@ewc/content` aliases so route handlers and libraries can be imported directly.

### Content inventory result

- 12 concept records, 14 comparison records, 52 source references, all at **L1**.
- Only one comparison (`comp-kong-wu`) links a `target_concept_id`; thirteen compare against a named tradition without its own atlas record.
- **No comparison has explicit bilateral evidence.** The schema stores one source list on the owner record. The existence of scholarship about the comparandum in a source ledger is not the same as structured owner-side and comparandum-side evidence.
- No record has a named specialist (L3) or community (L4) review, date or scope. No level was changed.

The first four candidates for bilateral evidence are `comp-kong-wu`, `comp-ren-agape`, `comp-shu-golden-rule` and `comp-cibei-caritas`, in that order.

## 2. Verification

All commands were run locally on 2026-12-15.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passed, no errors |
| `npm test` | **5 files, 50 tests passed** |
| `npm run build` | Passed; 79 pages generated across both locales |
| Static export (`STATIC_EXPORT=1 NEXT_PUBLIC_STATIC_EXPORT=1`, API/proxy/`force-dynamic` removed in a scratch workspace) | Passed; 78 HTML files, `index.html`, `404.html`, atlas output and Pages base-path assets present; repository files restored |
| `npm run audit:content` | 12 concepts, 14 comparisons, 52 sources, 1 linked target, 13 unlinked |
| Review endpoint without configuration | `503 review_unavailable`; no write |
| Configured server, missing bearer | `401 unauthorized`; no write |
| Configured server, wrong bearer | `401 unauthorized`; no write |
| Configured server, valid bearer, invalid decision | `422 invalid_decision`; no write |
| Configured server, valid bearer, `approved` with forged body `actor` | `200`; history actor was `test-operator` (the server value), not the forged value; `Cache-Control: no-store` |
| Contribution validation | `422 validation_failed` with field list |
| Guide validation | `400 question_required` |
| Dialogue page, unconfigured server | Renders `审校写入关闭` / closed-state copy |
| Dialogue page, configured server | Renders the single-operator-credential state |
| Browser QA, dialogue page at 1440 px and 390 px | No console errors, no horizontal overflow, closed notice present; token field absent when unconfigured |
| CI workflow | `verify` passed on push run `49522901546` and pull-request run `49522934346` (typecheck, 50 tests, production build) |

The manual review probe created one temporary contribution in `apps/web/.data/`; that directory was deleted after the probe. The test token was a local literal and was never committed.

Not verified in this environment:

- The **Pages deployment** after this change (requires merge to `main`); CI verification is confirmed, but the main-only deploy path has not run for this commit.
- Branch protection settings (403 from the integration token).
- External accessibility, security or scholarly review.
- A full browser visual regression across all changed routes; the dialogue page was checked in a real browser at desktop and mobile widths, and the configured state was checked in server-rendered HTML.

## 3. Risks and limitations

- **Shared operator credential**: possession of the token is the whole permission model. It is not an account, role, revocation or reviewer-separation system. Treat it as a local demo bridge.
- **Unauthenticated contribution writes** remain in the server demo. There is no spam control, CAPTCHA, distributed rate limit, privacy workflow or deletion path.
- **Local JSON storage** is not durable, concurrent-safe or tamper-evident. It is per instance and can be lost.
- **No bilateral evidence model**: the comparison schema needs explicit owner-side and comparandum-side sources before any claim of balanced comparison.
- **No L2/L3/L4 review**: the audit and UI say so; no reviewer was appointed by this change.
- **Branch protection is not enforced by code**. The PR check exists, but GitHub settings must require it. The main-only deployment is enforced by workflow triggers and guards, not by branch protection alone.
- **Workflow action versions** use official `actions/*` tags, not commit SHAs. Pin to verified SHAs if the project adopts stricter supply-chain policy.
- **No production switch or data migration** was performed. No paid resource was created.

## 4. Rollback

- Revert the implementation commit (or the merge commit) with `git revert <sha>`.
- Review writes return to their previous behavior only if the route changes are reverted; with this change, unsetting `EWC_REVIEW_TOKEN` / `EWC_REVIEWER_ID` is the operational kill switch and keeps the endpoint closed.
- Reverting `.github/workflows/pages.yml` restores the previous deployment trigger. Do not leave a branch-push deploy trigger in place.
- The local `.data/` directory is disposable and ignored; deleting it removes demo contributions without touching content.
- No production data, content records or review levels need rollback.

## 5. Follow-ups, in order

1. Enable branch protection requiring the `verify` check (repository administrator).
2. Run the new PR workflow and confirm the static Pages workflow on `main`; record the run URLs.
3. Add explicit bilateral evidence to the comparison schema for `comp-kong-wu`, `comp-ren-agape`, `comp-shu-golden-rule` and `comp-cibei-caritas`.
4. Recruit named specialist reviewers; do not promote above L1 without a recorded scope and date.
5. Replace the review bridge and local store with authenticated, audited, durable moderation before any public contribution flow.
6. Run the pilot study and accessibility/privacy/security reviews.
