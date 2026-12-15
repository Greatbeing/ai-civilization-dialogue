import { notFound } from "next/navigation";

/**
 * Locale-scoped catch-all so that unknown paths inside a language keep the
 * site chrome and the branded 404 rather than falling back to Next's default.
 */
export default function CatchAllPage() {
  notFound();
}
