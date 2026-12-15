import { NextResponse, type NextRequest } from "next/server";
import { reviewContribution, type ReviewDecision } from "@/lib/contribution-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DECISIONS: ReviewDecision[] = ["approved", "changes_requested", "declined"];

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const input = (body ?? {}) as Record<string, unknown>;
  const decision = input.decision as ReviewDecision;
  const note = typeof input.note === "string" ? input.note.trim().slice(0, 1200) : "";
  const actor =
    typeof input.actor === "string" && input.actor.trim()
      ? input.actor.trim().slice(0, 60)
      : "编辑台";

  if (!DECISIONS.includes(decision)) {
    return NextResponse.json(
      { error: "invalid_decision", message: "decision must be approved, changes_requested or declined." },
      { status: 422 },
    );
  }
  if (decision !== "approved" && note.length < 3) {
    return NextResponse.json(
      { error: "note_required", message: "A short note is required when not accepting." },
      { status: 422 },
    );
  }

  try {
    const contribution = await reviewContribution(id, decision, note, actor);
    return NextResponse.json({ contribution });
  } catch (error) {
    const code = (error as { code?: string }).code;
    if (code === "NOT_FOUND") {
      return NextResponse.json({ error: "not_found" }, { status: 404 });
    }
    if (code === "SEED_READ_ONLY") {
      return NextResponse.json(
        { error: "seed_read_only", message: "Seed entries demonstrate the workflow and cannot be reviewed." },
        { status: 403 },
      );
    }
    return NextResponse.json({ error: "review_failed" }, { status: 500 });
  }
}
