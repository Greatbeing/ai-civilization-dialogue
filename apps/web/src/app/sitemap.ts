import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { concepts, humanQuestions, learningPaths } from "@ewc/content";
import { comparisonEntries } from "@/lib/comparisons";
import { LOCALES } from "@/lib/site";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eastwestcommons.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/questions",
    "/atlas",
    "/compare",
    "/bridge",
    "/paths",
    "/dialogue",
    "/developers",
    "/about",
    ...humanQuestions.map((question) => `/questions/${question.slug}`),
    ...concepts.map((concept) => `/atlas/${concept.id}`),
    ...learningPaths.map((path) => `/paths/${path.id}`),
    ...comparisonEntries.map((entry) => `/compare/${entry.id}`),
  ];

  return LOCALES.flatMap((locale) =>
    paths.map((path) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: new Date("2026-12-15"),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: {
        languages: {
          "zh-Hans": `${BASE}/zh${path}`,
          en: `${BASE}/en${path}`,
        },
      },
    })),
  );
}
