import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { dialogueSeeds } from "@ewc/content";
import type { Contribution, ReviewAction } from "@ewc/content-schema";

/**
 * Demo review store.
 *
 * Contributions are persisted to a local JSON file so the review workflow is
 * actually stateful across requests. It has no authentication and is NOT a
 * production moderation system. Do not expose this instance publicly.
 */

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "contributions.json");

async function readStored(): Promise<Contribution[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Contribution[]) : [];
  } catch {
    return [];
  }
}

async function writeStored(items: Contribution[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(items, null, 2), "utf8");
}

function byDateDesc(left: Contribution, right: Contribution): number {
  return right.created_at.localeCompare(left.created_at);
}

export async function listContributions(): Promise<Contribution[]> {
  const stored = await readStored();
  const seen = new Set(stored.map((item) => item.id));
  const seeds = dialogueSeeds.filter((seed) => !seen.has(seed.id));
  return [...stored, ...seeds].sort(byDateDesc);
}

export interface CreateContributionInput {
  concept_id: string;
  type: Contribution["type"];
  title: string;
  body: string;
  evidence: string;
  language: "zh" | "en";
  contributor?: string;
}

export async function createContribution(
  input: CreateContributionInput,
): Promise<Contribution> {
  const now = new Date().toISOString();
  const contribution: Contribution = {
    id: `contrib-${Date.now().toString(36)}-${randomBytes(3).toString("hex")}`,
    concept_id: input.concept_id,
    type: input.type,
    title: input.title,
    body: input.body,
    language: input.language,
    evidence: input.evidence,
    contributor: input.contributor?.trim() || "匿名读者",
    status: "submitted",
    created_at: now,
    history: [
      {
        at: now,
        actor: input.contributor?.trim() || "匿名读者",
        action: "submitted",
      },
    ],
    seed: false,
  };

  const stored = await readStored();
  stored.unshift(contribution);
  await writeStored(stored);
  return contribution;
}

export type ReviewDecision = "approved" | "changes_requested" | "declined";

export async function reviewContribution(
  id: string,
  decision: ReviewDecision,
  note: string,
  actor: string,
): Promise<Contribution> {
  if (!actor.trim()) {
    throw Object.assign(new Error("A trusted reviewer identity is required."), {
      code: "ACTOR_REQUIRED",
    });
  }

  const seed = dialogueSeeds.find((item) => item.id === id);
  if (seed) {
    throw Object.assign(new Error("Seed contributions are read-only."), {
      code: "SEED_READ_ONLY",
    });
  }

  const stored = await readStored();
  const index = stored.findIndex((item) => item.id === id);
  if (index < 0) {
    throw Object.assign(new Error("Contribution not found."), { code: "NOT_FOUND" });
  }

  const current = stored[index];
  if (!current) {
    throw Object.assign(new Error("Contribution not found."), { code: "NOT_FOUND" });
  }
  const status: Contribution["status"] =
    decision === "approved"
      ? "accepted"
      : decision === "changes_requested"
        ? "changes_requested"
        : "declined";

  const entry: ReviewAction = {
    at: new Date().toISOString(),
    actor,
    action: decision,
    note_zh: note,
    note_en: note,
  };

  const updated: Contribution = {
    ...current,
    status,
    history: [...current.history, entry],
  };
  stored[index] = updated;
  await writeStored(stored);
  return updated;
}
