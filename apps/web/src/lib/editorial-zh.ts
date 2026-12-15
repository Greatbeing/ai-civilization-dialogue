import type { Locale } from "./site";

/**
 * Presentation-layer Chinese for reviewer labels stored in English.
 * Editorial limitations are bilingual in the content records themselves.
 */
const REVIEWER_ZH: Record<string, string> = {
  "Project editorial desk": "项目编辑台",
};

export function localiseReviewer(locale: Locale, value: string): string {
  if (locale !== "zh") return value;
  return REVIEWER_ZH[value] ?? value;
}
