import { cn } from "@/lib/utils";
import { SEAL_FRAME, SEAL_GLYPH_PATHS, SEAL_VIEWBOX } from "./seal-paths";

type SealProps = {
  className?: string;
  /** Accessible name. Omit when the seal sits next to visible text (decorative). */
  title?: string;
};

export function Seal({ className, title }: SealProps) {
  return (
    <svg
      viewBox={SEAL_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("text-accent", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect
        x={SEAL_FRAME.x}
        y={SEAL_FRAME.y}
        width={SEAL_FRAME.size}
        height={SEAL_FRAME.size}
        rx={SEAL_FRAME.radius}
        strokeWidth={2.25}
      />
      {SEAL_GLYPH_PATHS.map((d) => (
        <path key={d} d={d} strokeWidth={2.5} />
      ))}
    </svg>
  );
}
