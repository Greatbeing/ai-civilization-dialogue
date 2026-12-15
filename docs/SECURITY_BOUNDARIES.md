# Security boundaries

Last updated: 2026-12-15

This document records what the research preview actually enforces. It is not a security certification and has not been reviewed by an external auditor.

## Review decisions

The review endpoint `POST /api/contributions/[id]/review` is fail-closed:

1. If `EWC_REVIEW_TOKEN` or `EWC_REVIEWER_ID` is missing, it returns `503 review_unavailable` before reading the request body.
2. If configured, it requires `Authorization: Bearer <EWC_REVIEW_TOKEN>` and compares a SHA-256 digest with `timingSafeEqual`.
3. The reviewer recorded in the decision history is `EWC_REVIEWER_ID` from the server environment. Any `actor` field in the request body is ignored.
4. Successful decisions append actor, action, timestamp, note and resulting status to the local contribution store, and emit a structured `review_write` log line.
5. Denied attempts emit a structured `review_write_denied` log line with the contribution id and reason, but no credential.

Limits:

- A single shared operator token is not a user account, role model, session or revocation system.
- `EWC_REVIEWER_ID` is configured by the operator; it is not independently verified against an identity provider.
- Logs are platform logs, not a tamper-evident audit store.
- Anyone who can read the server environment can act as the operator.
- The local JSON store has no transactions, concurrency control or backup. It is a demo.

The in-product queue hides review controls when the server reports that review writes are disabled. When configured, the operator enters the token in memory for the session; it is not stored in `localStorage` or cookies.

## Contribution submissions

`POST /api/contributions` is intentionally public in the local demo. It validates required fields and length bounds, requires explicit licence consent, and writes to the local JSON file. It has:

- no authentication;
- no distributed rate limiting or CAPTCHA;
- no spam classification;
- no privacy notice or deletion workflow;
- no durable or concurrent-safe storage.

Do not expose the server edition to the public internet as a contribution service. The GitHub Pages edition does not run this endpoint.

## Guide API

`POST /api/guide` is deterministic and stateless apart from an in-memory per-IP rate limiter (30 requests per minute). It calls no external model and needs no API key. The limiter is process-local and is not sufficient for a distributed deployment.

## Secrets and configuration

- Server-only variables: `EWC_REVIEW_TOKEN`, `EWC_REVIEWER_ID`.
- `.env.example` documents names only; `.env` and `.env.*` are ignored except the example.
- No secret is exposed through `NEXT_PUBLIC_*` variables.
- The static Pages build removes API routes and does not receive these values.
- Never commit tokens, personal data or production credentials.

## Deployment

- Pages deployment is main-only; PRs and feature branches run verification only.
- The deploy job is guarded by `github.ref == 'refs/heads/main'` and depends on the verified static build.
- Repository branch protection and environment rules are configured outside this repository's code where the available token does not permit inspection. The implementation report records that limitation.

## Remaining work before public contribution flows

- Identity provider, accounts, roles, reviewer separation and revocation.
- Durable transactional storage with backup, retention and deletion.
- Distributed rate limiting, spam/abuse controls and trusted proxy configuration.
- Privacy notice, data minimisation, export and deletion.
- Appeals, corrections and dispute handling.
- Tamper-evident audit logging, monitoring and incident response.
- External security review and dependency vulnerability process.

Until those exist, the only safe public deployment is the static reading edition.
