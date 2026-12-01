import type { ReactNode } from "react";
import type { ProjectArt as ProjectArtKind } from "@/content/site";
import { cn } from "@/lib/utils";

/** Original minimal line-art per project. Strokes inherit currentColor; one accent detail each. */
const ART: Record<ProjectArtKind, ReactNode> = {
  // Isolated tenant layers with a payout leaving one of them.
  rewards: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${44 + i * 14} ${26 + i * 12})`}>
          <rect width="84" height="46" rx="5" className="fill-background" />
          <rect width="84" height="46" rx="5" />
          <path d="M10 14h26M10 22h40" strokeOpacity="0.5" />
        </g>
      ))}
      <path d="M156 68h28" strokeDasharray="3 3" />
      <path d="M180 63l5 5-5 5" />
      <circle cx="198" cy="68" r="9" className="stroke-accent" />
      <path d="M195 68h6M198 65v6" className="stroke-accent" />
    </>
  ),
  // A hub with spokes to several gateways and a signed callback returning.
  payhub: (
    <>
      <rect x="100" y="44" width="40" height="32" rx="6" />
      <path d="M112 60h16" className="stroke-accent" />
      {[30, 60, 90].map((y) => (
        <g key={y}>
          <rect x="36" y={y - 10} width="34" height="20" rx="4" />
          <path d={`M70 ${y}C86 ${y} 86 60 100 60`} strokeOpacity="0.6" />
        </g>
      ))}
      <rect x="172" y="46" width="34" height="28" rx="4" />
      <path d="M140 56h32" />
      <path d="M168 52l4 4-4 4" />
      <path d="M172 66h-32" strokeDasharray="3 3" />
      <path d="M144 62l-4 4 4 4" />
    </>
  ),
  // A bill with a torn edge and a checksum stamp.
  bbps: (
    <>
      <path d="M86 18h68v76l-8.5-6-8.5 6-8.5-6-8.5 6-8.5-6-8.5 6-8.5-6-8.5 6z" />
      <path d="M98 34h44M98 44h30M98 54h38" strokeOpacity="0.5" />
      <path d="M98 70h20M130 70h12" />
      <circle cx="166" cy="78" r="16" className="stroke-accent" />
      <path d="M159 78l5 5 9-10" className="stroke-accent" />
    </>
  ),
  // A player frame with a time-boxed access bar.
  streaming: (
    <>
      <rect x="54" y="20" width="132" height="70" rx="6" />
      <path d="M112 42v26l22-13z" />
      <path d="M54 100h132" strokeOpacity="0.35" />
      <path d="M54 100h58" className="stroke-accent" />
      <circle cx="112" cy="100" r="3" className="fill-accent stroke-accent" />
      <circle cx="200" cy="34" r="10" strokeOpacity="0.6" />
      <path d="M200 28v6l4 3" strokeOpacity="0.6" />
    </>
  ),
  // Storefront stalls with an invoice sheet.
  marketplace: (
    <>
      <path d="M40 46l8-20h104l8 20" />
      <path d="M40 46h120" />
      {[40, 70, 100, 130].map((x) => (
        <path key={x} d={`M${x} 46c0 8 30 8 30 0`} strokeOpacity="0.6" />
      ))}
      <path d="M48 54v42h104V54" />
      <rect x="62" y="68" width="22" height="28" />
      <rect x="98" y="66" width="40" height="16" rx="2" strokeOpacity="0.6" />
      <path d="M176 36h32v48h-32z" className="fill-background" />
      <path d="M176 36h24l8 8v40h-32z" />
      <path d="M184 52h16M184 60h16M184 68h10" className="stroke-accent" />
    </>
  ),
};

export function ProjectArt({ kind, className }: { kind: ProjectArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("text-muted", className)}
    >
      {ART[kind]}
    </svg>
  );
}
