#!/usr/bin/env node
/**
 * Repeatable content inventory and bilateral-evidence audit.
 *
 * This is a baseline report, not an expert review. The current schema stores
 * comparison sources on the owning concept record; it has no explicit
 * left/right source arrays. The audit therefore reports what exists and
 * refuses to infer that a comparison is bilaterally evidenced.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const conceptsDir = join(process.cwd(), "content/concepts");
const concepts = readdirSync(conceptsDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(readFileSync(join(conceptsDir, file), "utf8")))
  .sort((left, right) => left.id.localeCompare(right.id));

const byId = new Map(concepts.map((concept) => [concept.id, concept]));
const rows = [];
const findings = [];
const structuralFindings = [];

function sourceIds(concept) {
  return new Set((concept.source_references ?? []).map((source) => source.id));
}

for (const concept of concepts) {
  const sourceIdsOwn = sourceIds(concept);
  const comparisons = concept.comparisons ?? [];
  for (const comparison of comparisons) {
    const target = comparison.target_concept_id
      ? byId.get(comparison.target_concept_id)
      : undefined;
    const targetSources = target ? sourceIds(target).size : 0;
    const unresolved = (comparison.source_reference_ids ?? []).filter(
      (id) => !sourceIdsOwn.has(id),
    );
    if (unresolved.length > 0) {
      structuralFindings.push(
        `${comparison.id}: unresolved comparison source ids (${unresolved.join(", ")})`,
      );
    }
    if (comparisons.length > 0 && (comparison.limits_of_analogy ?? []).length === 0) {
      structuralFindings.push(`${comparison.id}: no limit of analogy`);
    }
    rows.push({
      comparison,
      owner: concept,
      target,
      ownerSources: (comparison.source_reference_ids ?? []).length,
      targetSources,
      bilateral: "not modelled",
    });
  }
  if ((concept.editorial?.review_level ?? 0) > 1) {
    const reviewers = concept.editorial?.reviewers ?? [];
    if (reviewers.length === 0 || !concept.editorial?.last_reviewed_at) {
      findings.push(
        `${concept.id}: review level above L1 without named reviewers and a review date`,
      );
    }
  }
  if ((concept.rights?.third_party_material_reviewed ?? false) !== true) {
    findings.push(`${concept.id}: third-party material not marked reviewed`);
  }
  for (const source of concept.source_references ?? []) {
    if (source.rights_status === "unknown") {
      findings.push(`${concept.id}/${source.id}: unknown rights status`);
    }
  }
}

const totalComparisons = rows.length;
const linked = rows.filter((row) => row.target);
const missingTargets = rows.filter((row) => !row.target);
const totalSources = concepts.reduce(
  (total, concept) => total + (concept.source_references ?? []).length,
  0,
);
const questionsDir = join(process.cwd(), "content/questions");
const questions = existsSync(questionsDir)
  ? readdirSync(questionsDir)
      .filter((file) => file.endsWith(".json"))
      .map((file) => JSON.parse(readFileSync(join(questionsDir, file), "utf8")))
      .sort((left, right) => left.number - right.number)
  : [];

for (const question of questions) {
  for (const section of question.sections ?? []) {
    const concept = byId.get(section.concept_id);
    if (!concept) {
      structuralFindings.push(
        `${question.id}/${section.id}: unknown concept id ${section.concept_id}`,
      );
      continue;
    }
    const passageIds = new Set((concept.passages ?? []).map((passage) => passage.id));
    if (!passageIds.has(section.passage_id)) {
      structuralFindings.push(
        `${question.id}/${section.id}: passage ${section.passage_id} not found on ${concept.id}`,
      );
    }
  }
  if ((question.editorial?.review_level ?? 0) > 1) {
    findings.push(`${question.id}: review level above L1 without a named reviewer`);
  }
  if ((question.editorial?.status ?? "") === "published") {
    findings.push(`${question.id}: marked published without reader testing`);
  }
}

const reviewLevels = new Map();
for (const concept of concepts) {
  const level = `L${concept.editorial?.review_level ?? "?"}`;
  reviewLevels.set(level, (reviewLevels.get(level) ?? 0) + 1);
}

const lines = [];
lines.push("# Content audit — baseline");
lines.push("");
lines.push(`Generated: ${new Date().toISOString().slice(0, 10)}`);
lines.push("");
lines.push("> This is an inventory of the repository records, not a scholarly review.");
lines.push("");
lines.push("## Summary");
lines.push("");
lines.push(`- Concepts: **${concepts.length}**`);
lines.push(`- Comparison records: **${totalComparisons}**`);
lines.push(`- Source references: **${totalSources}**`);
lines.push(
  `- Comparison targets linked to another atlas record: **${linked.length}**; not linked: **${missingTargets.length}**`,
);
lines.push(
  `- Review levels: ${[...reviewLevels.entries()].map(([level, count]) => `${level} × ${count}`).join(", ")}`,
);
lines.push(
  "- Explicit bilateral source arrays: **none** — the current schema has no left/right source fields.",
);
lines.push(
  `- Human Question readings: **${questions.length}**, each with **${questions[0]?.sections?.length ?? 0}** tradition sections`,
);
lines.push("");
lines.push("## Concepts");
lines.push("");
lines.push("| ID | Label | Review | Sources | Passages | Interpretations | Comparisons |");
lines.push("| --- | --- | --- | ---: | ---: | ---: | ---: |");
for (const concept of concepts) {
  lines.push(
    `| \`${concept.id}\` | ${concept.labels.zh} / ${concept.labels.en} | L${concept.editorial?.review_level ?? "?"} | ${concept.source_references?.length ?? 0} | ${concept.passages?.length ?? 0} | ${concept.interpretations?.length ?? 0} | ${concept.comparisons?.length ?? 0} |`,
  );
}
lines.push("");
lines.push("## Comparisons");
lines.push("");
lines.push(
  "| Comparison | Owner | Comparandum | Target record | Comparison sources | Target-record sources | Bilateral evidence |",
);
lines.push("| --- | --- | --- | --- | ---: | ---: | --- |");
for (const row of rows) {
  const target = row.target ? `\`${row.target.id}\`` : "— (no atlas target)";
  lines.push(
    `| \`${row.comparison.id}\` | \`${row.owner.id}\` | ${row.comparison.compared_concept} | ${target} | ${row.ownerSources} | ${row.targetSources} | ${row.bilateral} |`,
  );
}
lines.push("");
lines.push("## Human Questions");
lines.push("");
lines.push("| Reading | Question | Sections | Concepts | Review | Status |");
lines.push("| --- | --- | ---: | --- | --- | --- |");
for (const question of questions) {
  const conceptIds = (question.sections ?? [])
    .map((section) => `\`${section.concept_id}\``)
    .join(", ");
  lines.push(
    `| \`${question.slug}\` | ${question.question_zh} / ${question.question_en} | ${question.sections?.length ?? 0} | ${conceptIds} | L${question.editorial?.review_level ?? "?"} | ${question.editorial?.status ?? "?"} |`,
  );
}
lines.push("");
lines.push("## Findings");
lines.push("");
if (structuralFindings.length > 0) {
  lines.push("### Structural errors — these fail the audit");
  lines.push("");
  for (const finding of structuralFindings) lines.push(`- ${finding}`);
  lines.push("");
}
if (findings.length === 0 && structuralFindings.length === 0) {
  lines.push("- No structural source errors or missing limits of analogy were found.");
} else {
  for (const finding of findings) lines.push(`- ${finding}`);
}
lines.push(
  "- All comparisons still need separate owner-side and comparandum-side evidence, including primary texts, translations, scholarship and stated analogy limits.",
);
lines.push(
  "- No record has a verifiable specialist (L3) or community (L4) review. Do not promote a review level without a named reviewer, date and recorded scope.",
);
if (questions.length > 0) {
  lines.push(
    "- No Human Question reading has been tested with ordinary readers. Do not mark one published or raise its review level without recorded reader testing.",
  );
}
lines.push("");

process.stdout.write(lines.join("\n"));

if (structuralFindings.length > 0) {
  process.stderr.write(
    `audit:content failed: ${structuralFindings.length} structural error(s)\n`,
  );
  process.exitCode = 1;
}
