import type { ReactNode } from "react";

/**
 * Content is visible by default. Scroll-triggered hiding caused blank sections
 * for print, snapshots and any environment where hydration was delayed, so the
 * reveal effect is now purely typographic: no opacity gate on content.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
