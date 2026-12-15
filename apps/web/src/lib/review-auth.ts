import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Server-only review authorization.
 *
 * There is no user-account or role service in this repository yet. Until one
 * exists, review writes are fail-closed: they work only when the operator has
 * configured a service credential and an explicit reviewer identity on the
 * server. The reviewer identity is read from the server environment, never
 * from the request body, so a caller cannot choose who a decision is
 * attributed to.
 *
 * This is a single-operator bridge, not production authentication. It does not
 * provide accounts, roles, revocation, multi-reviewer separation or a full
 * audit backend. See docs/DEPLOYMENT.md and docs/SECURITY_BOUNDARIES.md.
 */

export const REVIEW_TOKEN_ENV = "EWC_REVIEW_TOKEN";
export const REVIEWER_ID_ENV = "EWC_REVIEWER_ID";

export type ReviewAuth =
  | { ok: true; actor: string }
  | {
      ok: false;
      status: 401 | 503;
      error: "unauthorized" | "review_unavailable";
      message: string;
    };

function configuredValue(env: NodeJS.ProcessEnv, key: string): string {
  const value = env[key];
  return typeof value === "string" ? value.trim() : "";
}

export function reviewWritesConfigured(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return Boolean(
    configuredValue(env, REVIEW_TOKEN_ENV) &&
      configuredValue(env, REVIEWER_ID_ENV),
  );
}

function constantTimeEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left, "utf8").digest();
  const rightDigest = createHash("sha256").update(right, "utf8").digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function authorizeReview(
  headers: Headers,
  env: NodeJS.ProcessEnv = process.env,
): ReviewAuth {
  const token = configuredValue(env, REVIEW_TOKEN_ENV);
  const reviewerId = configuredValue(env, REVIEWER_ID_ENV);

  if (!token || !reviewerId) {
    return {
      ok: false,
      status: 503,
      error: "review_unavailable",
      message:
        "Review writes are closed on this server until a trusted operator credential is configured.",
    };
  }

  const authorization = headers.get("authorization")?.trim() ?? "";
  const [scheme, ...rest] = authorization.split(/\s+/);
  const supplied = scheme?.toLowerCase() === "bearer" ? rest.join(" ") : "";

  if (!supplied || !constantTimeEqual(supplied, token)) {
    return {
      ok: false,
      status: 401,
      error: "unauthorized",
      message: "A valid operator credential is required to review contributions.",
    };
  }

  return { ok: true, actor: reviewerId };
}
