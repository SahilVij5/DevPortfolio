import { cn } from "@/lib/utils";
import { MONOGRAM_PATHS, MONOGRAM_STROKE, MONOGRAM_VIEWBOX } from "./monogram-paths";

type MonogramProps = {
  className?: string;
  /** Accessible name. Omit when the mark sits next to visible text (decorative). */
  title?: string;
};

/** "SV" in a dark rounded square: same look in both themes. */
export function Monogram({ className, title }: MonogramProps) {
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-[22%] border border-black/80 bg-[#141416] text-[#ededec]",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.10),inset_0_-2px_4px_rgb(0_0_0/0.45)] dark:border-white/15",
        className,
      )}
    >
      <svg
        viewBox={MONOGRAM_VIEWBOX}
        fill="none"
        stroke="currentColor"
        strokeWidth={MONOGRAM_STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-full"
      >
        {MONOGRAM_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </span>
  );
}
