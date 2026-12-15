import { NextResponse, type NextRequest } from "next/server";
import { authorizeReview } from "@/lib/review-auth";
import { reviewContribution, type ReviewDecision } from "@/lib/contribution-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DECISIONS: ReviewDecision[] = ["approved", "changes_requested", "declined"];

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const auth = authorizeReview(request.headers);

  if (!auth.ok) {
    console.warn(
      JSON.stringify({
        event: "review_write_denied",
        contribution_id: id,
        result: auth.error,
        at: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { error: auth.error, message: auth.message },
      { status: auth.status, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "invalid_json" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const decision = input.decision as ReviewDecision;
  const note = typeof input.note === "string" ? input.note.trim().slice(0, 1200) : "";

  if (!DECISIONS.includes(decision)) {
    return NextResponse.json(
      { error: "invalid_decision", message: "decision must be approved, changes_requested or declined." },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (decision !== "approved" && note.length < 3) {
    return NextResponse.json(
      { error: "note_required", message: "A short note is required when not accepting." },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const contribution = await reviewContribution(id, decision, note, auth.actor);
    console.info(
      JSON.stringify({
        event: "review_write",
        contribution_id: id,
        actor: auth.actor,
        result: contribution.status,
        at: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { contribution },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "NOT_FOUND") {
      return NextResponse.json(
        { error: "not_found" },
        { status: 404, headers: { "Cache-Control": "no-store" } },
      );
    }
    if (code === "SEED_READ_ONLY") {
      return NextResponse.json(
        {
          error: "seed_read_only",
          message: "Seed entries demonstrate the workflow and cannot be reviewed.",
        },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      );
    }
    console.error(
      JSON.stringify({
        event: "review_write_failed",
        contribution_id: id,
        actor: auth.actor,
        at: new Date().toISOString(),
      }),
    );
    return NextResponse.json(
      { error: "review_failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
