# Content Model and Knowledge Structure

## Purpose
Store knowledge as traceable, revisable objects—not anonymous blocks of generated prose. Each object retains source, provenance, editorial status, rights and relationships.

## Core object types

### Tradition
A historically changing and internally diverse tradition or school. Never model it as a single voice.

### Text
Stable ID; canonical and alternate titles; author/compiler where known; language; approximate date; textual history; edition/publisher; rights/licence; persistent source URL or identifier; editorial notes.

### Passage
Text ID; chapter/section/verse/page locator; original text or permitted excerpt; edition details; surrounding context; rights basis and quotation limits.

### Translation
Passage/text ID; target language; translator; publication details; year and edition; licence/rights status; translation notes and disputed terms.

### Concept
Preferred label; original script; transliteration; language; tradition, school, period and context; short and expanded explanation; related concepts; not-to-be-confused-with notes; evidence links; interpretive disagreements; editorial status and version.

### Interpretation
Claim or reading; author/reviewer; date; method and scope; sources; alternative readings; confidence/status (well-supported, debated, tentative); relationship to other interpretations.

### Comparison
Concepts compared; question and dimensions; similarities; differences; limits of analogy; historical caveats; sources on both sides; reviewer and status. A comparison does not imply equivalence.

### Learning resource
Learning path, lesson, glossary, question set, audio/video script or reading guide with audience level, objectives, prerequisites, sources and review status.

### Dialogue contribution
Question, annotation, correction or response with author, timestamp, language, references, moderation state and edit history. Minimize personal data.

### AI explanation
Where practical, record model/provider and version; workflow version; source IDs and versions; generation time; language and audience level; uncertainty or abstention state; human review status; feedback and correction history. AI explanations are not primary sources.

## Provenance requirements
Every public knowledge claim should connect to a primary text/reliable edition, peer-reviewed or authoritative scholarship, institutional/archival source, or clearly attributed and scoped practitioner testimony. A source must actually support the claim.

## Concept relations
Use explicit relations such as:
- part of
- influenced by
- historically related to
- contrasts with
- resembles in some respects
- translated as
- interpreted by
- appears in
- contested by
- not equivalent to

## Editorial states
draft; needs sources; under review; approved; published; contested; needs revision; withdrawn.

A contested entry may remain published if disagreement is visible and responsibly presented.

## Interoperability
Use stable IDs, UTF-8, ISO language tags, explicit licence metadata and exportable formats such as JSON or JSON-LD where appropriate. Test the schema against real content before treating it as final.

## Minimal concept record (illustrative)
- id: concept-ren
- labels: zh=仁; en=ren
- original script: 仁
- transliteration: ren
- tradition: Confucian
- scope note: Meaning varies across texts, periods and interpreters.
- sources: empty until reviewed
- editorial status: draft
- version: 0.1
