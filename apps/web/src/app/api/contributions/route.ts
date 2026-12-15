import { NextResponse, type NextRequest } from "next/server";
import { concepts, dialogueSeeds } from "@ewc/content";
import { createContribution, listContributions } from "@/lib/contribution-store";
import { reviewWritesConfigured } from "@/lib/review-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = ["question", "correction", "translation_note", "alternative_reading"];

export async function GET() {
  const contributions = await listContributions();
  return NextResponse.json(
    {
      contributions,
      counts: {
        total: contributions.length,
        awaiting_review: contributions.filter((item) =>
          ["submitted", "in_review", "changes_requested"].includes(item.status),
        ).length,
        seeds: dialogueSeeds.length,
      },
      capabilities: {
        review_writes: reviewWritesConfigured(),
        contribution_writes: true,
        durable_storage: false,
      },
      note:
        "Demo store: JSON file in the local instance. Contribution submissions are unauthenticated and local-only. Review writes are fail-closed unless a server operator credential is configured. Do not expose publicly.",
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const conceptId = typeof input.concept_id === "string" ? input.concept_id : "";
  const type = typeof input.type === "string" ? input.type : "";
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const text = typeof input.body === "string" ? input.body.trim() : "";
  const evidence = typeof input.evidence === "string" ? input.evidence.trim() : "";
  const language = input.language === "en" ? "en" : "zh";
  const contributor =
    typeof input.contributor === "string" ? input.contributor.trim().slice(0, 60) : "";
  const consent = input.consent === true;

  const errors: string[] = [];
  if (!concepts.some((concept) => concept.id === conceptId)) errors.push("concept_id");
  if (!TYPES.includes(type)) errors.push("type");
  if (title.length < 4 || title.length > 120) errors.push("title");
  if (text.length < 20 || text.length > 2000) errors.push("body");
  if (evidence.length < 3 || evidence.length > 1200) errors.push("evidence");
  if (!consent) errors.push("consent");

  if (errors.length > 0) {
    return NextResponse.json(
      {
        error: "validation_failed",
        fields: errors,
        message:
          "A concept, type, title (4–120), body (20–2000), evidence (3–1200) and licence consent are required.",
      },
      { status: 422 },
    );
  }

  try {
    const contribution = await createContribution({
      concept_id: conceptId,
      type: type as never,
      title,
      body: text,
      evidence,
      language,
      contributor: contributor || undefined,
    });
    return NextResponse.json(
      { contribution },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "storage_failed", message: "The demo store could not be written." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
