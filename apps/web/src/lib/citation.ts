export type CitationFormat = "bibtex" | "chicago" | "url";

export interface CitationInput {
  id: string;
  title: string;
  url: string;
  version: string;
  kindLabel: string;
  year?: number;
}

export function buildCitations(input: CitationInput): Record<CitationFormat, string> {
  const year = input.year ?? 2026;
  const note = `${input.kindLabel}, version ${input.version}, L1 editorial review`;

  const bibtex = [
    `@misc{ewc-${input.id},`,
    `  author       = {{East-West Commons}},`,
    `  title        = {{${input.title}}},`,
    `  year         = {${year}},`,
    `  howpublished = {\\url{${input.url}}},`,
    `  note         = {${note}}`,
    `}`,
  ].join("\n");

  const chicago = `East-West Commons. “${input.title}.” ${input.kindLabel}, version ${input.version}, ${year}. ${input.url}.`;

  return { bibtex, chicago, url: input.url };
}
