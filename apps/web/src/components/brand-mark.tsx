/**
 * 回廊 / The Cloister Walk.
 *
 * One continuous line enters at the open corner, circles the courtyard and
 * returns to the vermilion source at the centre. The path is drawn on a
 * 96 × 96 grid with a 6.5 stroke; the source is 16 × 16, the same width as the
 * entrance. Never close the entrance or fill the path.
 */
export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="4 4 88 88"
        width={size}
        height={size}
        className="block text-ink"
        focusable="false"
      >
        <path
          d="M84 12 H12 V84 H84 V28 H28 V68 H68 V48 H48"
          fill="none"
          stroke="currentColor"
          strokeWidth={6.5}
          strokeLinecap="square"
        />
        <rect
          x="40"
          y="40"
          width="16"
          height="16"
          className="fill-[#A3342B] dark:fill-[#D37162]"
        />
      </svg>
    </span>
  );
}
