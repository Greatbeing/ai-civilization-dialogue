import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import {
  REVIEWER_ID_ENV,
  REVIEW_TOKEN_ENV,
  authorizeReview,
  reviewWritesConfigured,
} from "../apps/web/src/lib/review-auth";
import { POST as reviewPost } from "../apps/web/src/app/api/contributions/[id]/review/route";
import { POST as contributionPost } from "../apps/web/src/app/api/contributions/route";
import { POST as guidePost } from "../apps/web/src/app/api/guide/route";

const ORIGINAL_TOKEN = process.env[REVIEW_TOKEN_ENV];
const ORIGINAL_REVIEWER = process.env[REVIEWER_ID_ENV];

function restoreEnv() {
  if (ORIGINAL_TOKEN === undefined) delete process.env[REVIEW_TOKEN_ENV];
  else process.env[REVIEW_TOKEN_ENV] = ORIGINAL_TOKEN;
  if (ORIGINAL_REVIEWER === undefined) delete process.env[REVIEWER_ID_ENV];
  else process.env[REVIEWER_ID_ENV] = ORIGINAL_REVIEWER;
}

beforeEach(() => {
  delete process.env[REVIEW_TOKEN_ENV];
  delete process.env[REVIEWER_ID_ENV];
});

afterEach(() => {
  restoreEnv();
  vi.restoreAllMocks();
});

describe("review authorization", () => {
  it("is fail-closed when no operator credential is configured", () => {
    expect(reviewWritesConfigured({})).toBe(false);
    const result = authorizeReview(new Headers(), {});
    expect(result).toMatchObject({
      ok: false,
      status: 503,
      error: "review_unavailable",
    });
  });

  it("requires both a token and a server-side reviewer identity", () => {
    expect(
      reviewWritesConfigured({
        [REVIEW_TOKEN_ENV]: "token",
      } as NodeJS.ProcessEnv),
    ).toBe(false);
    expect(
      reviewWritesConfigured({
        [REVIEWER_ID_ENV]: "operator",
      } as NodeJS.ProcessEnv),
    ).toBe(false);
    expect(
      reviewWritesConfigured({
        [REVIEW_TOKEN_ENV]: "token",
        [REVIEWER_ID_ENV]: "operator",
      } as NodeJS.ProcessEnv),
    ).toBe(true);
  });

  it("rejects missing or wrong bearer credentials", () => {
    const env = {
      [REVIEW_TOKEN_ENV]: "correct-token",
      [REVIEWER_ID_ENV]: "operator",
    } as NodeJS.ProcessEnv;

    expect(authorizeReview(new Headers(), env)).toMatchObject({
      ok: false,
      status: 401,
      error: "unauthorized",
    });
    expect(
      authorizeReview(new Headers({ authorization: "Bearer wrong" }), env),
    ).toMatchObject({ ok: false, status: 401 });
    expect(
      authorizeReview(new Headers({ authorization: "Token correct-token" }), env),
    ).toMatchObject({ ok: false, status: 401 });
  });

  it("attributes a valid decision to the server-configured reviewer", () => {
    const env = {
      [REVIEW_TOKEN_ENV]: "correct-token",
      [REVIEWER_ID_ENV]: "server-operator",
    } as NodeJS.ProcessEnv;

    expect(
      authorizeReview(
        new Headers({ authorization: "Bearer correct-token" }),
        env,
      ),
    ).toEqual({ ok: true, actor: "server-operator" });
  });

  it("does not allow a request body to choose the reviewer", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const request = new NextRequest("http://localhost/api/contributions/contribution-1/review", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ decision: "approved", actor: "forged-admin" }),
    });

    const response = await reviewPost(request, {
      params: Promise.resolve({ id: "contribution-1" }),
    });
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      error: "review_unavailable",
    });
    expect(warn).toHaveBeenCalled();
  });
});

describe("review route fail-closed behaviour", () => {
  it("refuses unauthenticated review writes before reading the body", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const request = new NextRequest("http://localhost/api/contributions/x/review", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "not-json",
    });
    const response = await reviewPost(request, {
      params: Promise.resolve({ id: "x" }),
    });
    expect(response.status).toBe(503);
    expect(warn).toHaveBeenCalled();
  });

  it("rejects an invalid decision after a valid operator credential", async () => {
    process.env[REVIEW_TOKEN_ENV] = "correct-token";
    process.env[REVIEWER_ID_ENV] = "operator";
    const request = new NextRequest("http://localhost/api/contributions/x/review", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer correct-token",
      },
      body: JSON.stringify({ decision: "publish" }),
    });
    const response = await reviewPost(request, {
      params: Promise.resolve({ id: "x" }),
    });
    expect(response.status).toBe(422);
    await expect(response.json()).resolves.toMatchObject({
      error: "invalid_decision",
    });
  });

  it("rejects a wrong token when the server is configured", async () => {
    process.env[REVIEW_TOKEN_ENV] = "correct-token";
    process.env[REVIEWER_ID_ENV] = "operator";
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const request = new NextRequest("http://localhost/api/contributions/x/review", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer wrong-token",
      },
      body: JSON.stringify({ decision: "approved" }),
    });
    const response = await reviewPost(request, {
      params: Promise.resolve({ id: "x" }),
    });
    expect(response.status).toBe(401);
    expect(warn).toHaveBeenCalled();
  });
});

describe("contribution input validation", () => {
  it("rejects malformed JSON without writing", async () => {
    const request = new NextRequest("http://localhost/api/contributions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });
    const response = await contributionPost(request);
    expect(response.status).toBe(400);
  });

  it("rejects an empty guide question", async () => {
    const request = new NextRequest("http://localhost/api/guide", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ question: "" }),
    });
    const response = await guidePost(request);
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      error: "question_required",
    });
  });

  it("returns field-level validation errors for an empty submission", async () => {
    const request = new NextRequest("http://localhost/api/contributions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ consent: false }),
    });
    const response = await contributionPost(request);
    expect(response.status).toBe(422);
    await expect(response.json()).resolves.toMatchObject({
      error: "validation_failed",
      fields: expect.arrayContaining(["concept_id", "type", "title", "body", "evidence", "consent"]),
    });
  });
});
