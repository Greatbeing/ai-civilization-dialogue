# Content Schema Package

This directory contains the first version of the canonical concept-record schema.

## Files
- concept.schema.json — JSON Schema Draft 2020-12 for a concept record.
- examples/concept-record.template.json — blank template only; it contains no approved cultural claims.

## Design constraints
- Chinese and English labels are required for the initial bilingual pilot.
- Source references carry rights status and the claims they support.
- Interpretations identify whether they are textual observations, scholarly/traditional interpretations, project inferences or pedagogical paraphrases.
- Comparisons must state differences and limits of analogy; similarity alone is insufficient.
- Editorial status and review level are explicit.
- AI-generated explanations are not part of this canonical concept record and must remain separately traceable.

## Validation
Use a JSON Schema Draft 2020-12 validator. The schema should be tested against reviewed pilot content before being considered stable. Backward-incompatible changes require a schema version increment and migration note.

## Current status
Version 0.1 is an initial engineering proposal. See the open issue for validation against real pilot content.
