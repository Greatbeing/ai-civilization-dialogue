import { NextResponse, type NextRequest } from "next/server";
import { answerQuestion } from "@ewc/ai-core";
import { concepts, CORPUS_UPDATED, CORPUS_VERSION } from "@ewc/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;
const buckets = new Map<string, number[]>();

function allowed(key: string): boolean {
  const now = Date.now();
  const history = (buckets.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (history.length >= MAX_REQUESTS) {
    buckets.set(key, history);
    return false;
  }
  history.push(now);
  buckets.set(key, history);
  if (buckets.size > 5_000) {
    for (const [bucketKey, times] of buckets) {
      if (times.every((time) => now - time > WINDOW_MS)) buckets.delete(bucketKey);
    }
  }
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";
  if (!allowed(ip)) {
    return NextResponse.json(
      { error: "rate_limited", message: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_json", message: "Request body must be JSON." },
      { status: 400 },
    );
  }

  const payload = (body ?? {}) as {
    question?: unknown;
    locale?: unknown;
    level?: unknown;
  };
  const question = typeof payload.question === "string" ? payload.question.trim() : "";
  const locale = payload.locale === "en" ? "en" : "zh";
  const level = payload.level === "study" ? "study" : "intro";

  if (question.length < 2) {
    return NextResponse.json(
      { error: "question_required", message: "A question of at least 2 characters is required." },
      { status: 400 },
    );
  }
  if (question.length > 500) {
    return NextResponse.json(
      { error: "question_too_long", message: "Questions are limited to 500 characters." },
      { status: 413 },
    );
  }

  const answer = answerQuestion(question, concepts, {
    locale,
    level,
    corpusVersion: CORPUS_VERSION,
    corpusUpdated: CORPUS_UPDATED,
  });

  return NextResponse.json(answer, {
    headers: {
      "Cache-Control": "no-store",
      "X-Guide-Workflow": answer.trace.workflow,
    },
  });
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/guide",
    method: "POST",
    body: { question: "string (2–500 chars)", locale: "zh | en", level: "intro | study" },
    description:
      "Deterministic, source-grounded composition over the curated corpus. No external generative model is called.",
    corpus: { version: CORPUS_VERSION, updated: CORPUS_UPDATED, records: concepts.length },
  });
}
