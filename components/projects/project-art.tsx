import type { ReactNode } from "react";
import type { ProjectArt as ProjectArtKind } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Original cover art: a fine line diagram for each project (400×200 canvas), with the
 * project's outlined logotype layered on top. Strokes inherit currentColor; one accent detail each.
 */
const DIAGRAMS: Record<ProjectArtKind, ReactNode> = {
  // Isolated tenant boxes over one shared database, with a payout leaving it.
  rewards: (
    <>
      {[30, 155, 280].map((x) => (
        <g key={x}>
          <rect x={x} y="22" width="90" height="44" rx="5" />
          <path d={`M${x + 12} 36h34M${x + 12} 46h52`} strokeOpacity="0.6" />
          <path d={`M${x + 45} 66C${x + 45} 110 200 112 200 136`} strokeOpacity="0.6" />
        </g>
      ))}
      <path d="M137.5 12v176M262.5 12v176" strokeDasharray="3 5" strokeOpacity="0.6" />
      <ellipse cx="200" cy="142" rx="26" ry="7" />
      <path d="M174 142v28c0 4 12 7 26 7s26-3 26-7v-28" />
      <path d="M226 160h82" strokeDasharray="3 4" className="stroke-accent" />
      <path d="M302 155l6 5-6 5" className="stroke-accent" />
      <circle cx="326" cy="160" r="11" className="stroke-accent" />
    </>
  ),
  // One app routed through the hub to several gateways; a signed callback returns.
  payhub: (
    <>
      <rect x="22" y="76" width="66" height="48" rx="6" />
      <path d="M36 92h38M36 102h26" strokeOpacity="0.6" />
      {[44, 100, 156].map((y) => (
        <g key={y}>
          <rect x="312" y={y - 14} width="66" height="28" rx="5" />
          <path d={`M326 ${y}h20`} strokeOpacity="0.6" />
          <path
            d={`M88 100C200 100 200 ${y} 312 ${y}`}
            strokeOpacity={y === 100 ? 1 : 0.55}
            className={y === 100 ? "stroke-accent" : undefined}
          />
        </g>
      ))}
      <path d="M312 170C220 192 150 192 88 118" strokeDasharray="3 5" strokeOpacity="0.6" />
      <path d="M92 126l-4-8 9 1" strokeOpacity="0.6" />
    </>
  ),
  // Billers feeding a fetched bill (receipt with torn edge) and a checksum stamp.
  bbps: (
    <>
      {[50, 100, 150].map((y) => (
        <g key={y}>
          <circle cx="44" cy={y} r="12" />
          <path d={`M56 ${y}C150 ${y} 200 100 272 100`} strokeOpacity="0.5" />
        </g>
      ))}
      <path d="M272 18h96v160l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8z" />
      <path d="M288 40h64M288 54h44M288 68h56M288 82h36" strokeOpacity="0.6" />
      <path d="M288 140h28M332 140h20" />
      <circle cx="350" cy="110" r="14" className="stroke-accent" />
      <path d="M344 110l4 4 8-9" className="stroke-accent" />
    </>
  ),
  // A player frame with a time-boxed access bar and a 48h window clock.
  streaming: (
    <>
      <rect x="36" y="20" width="328" height="148" rx="8" />
      <path d="M36 140h328" strokeOpacity="0.4" />
      <path d="M52 148v12l10-6z" />
      <path d="M76 154h270" strokeOpacity="0.4" />
      <path d="M76 154h112" className="stroke-accent" />
      <circle cx="188" cy="154" r="3.5" className="fill-accent stroke-accent" />
      <circle cx="336" cy="48" r="13" strokeOpacity="0.7" />
      <path d="M336 40v8l5 4" strokeOpacity="0.7" />
      <path d="M52 40h60M52 50h40" strokeOpacity="0.5" />
      <path d="M36 182h328" strokeDasharray="2 6" strokeOpacity="0.4" />
    </>
  ),
  // Storefront tiles from many sellers, one with a sale tag.
  marketplace: (
    <>
      {[0, 1].map((row) =>
        [0, 1, 2, 3].map((col) => {
          const x = 22 + col * 92;
          const y = 18 + row * 92;
          return (
            <g key={`${row}-${col}`}>
              <rect x={x} y={y} width="80" height="76" rx="5" />
              <path
                d={`M${x} ${y + 18}c0 7 20 7 20 0c0 7 20 7 20 0c0 7 20 7 20 0c0 7 20 7 20 0`}
                strokeOpacity="0.6"
              />
              <path d={`M${x + 12} ${y + 56}h30`} strokeOpacity="0.5" />
            </g>
          );
        }),
      )}
      <path d="M326 110h28l8 8-8 8h-28z" className="stroke-accent" />
      <circle cx="334" cy="118" r="2" className="stroke-accent" />
    </>
  ),
};

type ProjectArtProps = { kind: ProjectArtKind; logotype: string; className?: string };

export function ProjectArt({ kind, logotype, className }: ProjectArtProps) {
  // Approximate Geist bold advance (~0.6em) to fit the word inside ~330 of the 400 units.
  const fontSize = Math.min(84, Math.round(330 / (logotype.length * 0.6)));
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("text-muted", className)}
    >
      <g strokeWidth="1" opacity="0.55">
        {DIAGRAMS[kind]}
      </g>
      <text
        x="200"
        y="100"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fontSize}
        fontWeight={700}
        letterSpacing="-0.03em"
        strokeWidth="2.5"
        // Stroke under the fill: hides overlapping glyph contours, leaving a clean ~1.25 outline.
        paintOrder="stroke"
        className="fill-surface stroke-foreground font-sans"
      >
        {logotype}
      </text>
    </svg>
  );
}
