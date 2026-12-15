import { BRAND } from "@/lib/site";

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex shrink-0 items-center justify-center bg-vermilion text-[#f8f2e6] transition-transform duration-500 group-hover:-rotate-2"
      style={{ width: size, height: size }}
    >
      <span
        className="font-serif leading-none tracking-[0.08em]"
        style={{
          fontSize: size * 0.3,
          writingMode: "vertical-rl",
          textOrientation: "upright",
        }}
      >
        {BRAND.seal}
      </span>
      <span
        className="pointer-events-none absolute inset-[3px] border border-[#f8f2e6]/35"
        aria-hidden="true"
      />
    </span>
  );
}
