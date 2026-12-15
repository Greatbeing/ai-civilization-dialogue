import { describe, expect, it } from "vitest";
import { buildCitations } from "../apps/web/src/lib/citation";

const input = {
  id: "compare-comp-kong-wu",
  title: "空 ↔ 道家的无",
  url: "https://eastwestcommons.org/zh/compare/comp-kong-wu",
  version: "0.3.0",
  kindLabel: "对照档案，东西会客厅",
};

describe("citation export", () => {
  it("builds a Chicago-style note with the permalink", () => {
    const { chicago } = buildCitations(input);
    expect(chicago).toContain("East-West Commons");
    expect(chicago).toContain(input.title);
    expect(chicago).toContain(input.url);
    expect(chicago).toContain("version 0.3.0");
  });

  it("builds parseable BibTeX with a stable citation key", () => {
    const { bibtex } = buildCitations(input);
    expect(bibtex.startsWith("@misc{ewc-compare-comp-kong-wu,")).toBe(true);
    expect(bibtex).toContain("howpublished = {\\url{https://eastwestcommons.org");
    expect(bibtex.trim().endsWith("}")).toBe(true);
    expect((bibtex.match(/{/g) ?? []).length).toBe((bibtex.match(/}/g) ?? []).length);
  });

  it("returns the raw permalink for link copying", () => {
    expect(buildCitations(input).url).toBe(input.url);
  });
});
