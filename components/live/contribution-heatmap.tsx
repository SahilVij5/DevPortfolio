import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ui/external-link";
import type { ContributionCalendar, ContributionLevel } from "@/lib/live/github";
import { HeatmapHover } from "./heatmap-hover";

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
const TOP = 16; // room for month labels

const LEVELS: { level: ContributionLevel; className: string; label: string }[] = [
  { level: "NONE", className: "fill-foreground/[0.07]", label: "No contributions" },
  { level: "FIRST_QUARTILE", className: "fill-accent/30", label: "Low" },
  { level: "SECOND_QUARTILE", className: "fill-accent/55", label: "Medium" },
  { level: "THIRD_QUARTILE", className: "fill-accent/80", label: "High" },
  { level: "FOURTH_QUARTILE", className: "fill-accent", label: "Highest" },
];

const square = (x: number, y: number) => `M${x} ${y}h${CELL}v${CELL}h-${CELL}z`;
const monthFmt = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

type Props = { calendar: ContributionCalendar; profileUrl: string };

/**
 * One <path> per intensity level instead of ~370 <rect>s keeps the DOM tiny.
 * The numbers are summarised in text for screen readers.
 */
export function ContributionHeatmap({ calendar, profileUrl }: Props) {
  const paths = new Map<ContributionLevel, string>(LEVELS.map((l) => [l.level, ""]));
  const months: { x: number; label: string }[] = [];

  calendar.weeks.forEach((week, wi) => {
    const first = week[0];
    if (first) {
      const d = new Date(`${first.date}T00:00:00Z`);
      const label = monthFmt.format(d);
      if (d.getUTCDate() <= 7 && months.at(-1)?.label !== label) months.push({ x: wi * STEP, label });
    }
    week.forEach((day) => {
      const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      paths.set(day.level, (paths.get(day.level) ?? "") + square(wi * STEP, TOP + dow * STEP));
    });
  });

  const width = calendar.weeks.length * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;
  const total = new Intl.NumberFormat("en-IN").format(calendar.total);
  const days = calendar.weeks.flat();

  return (
    <div>
      <div className="-mx-1 overflow-x-auto px-1 pb-2 [direction:rtl]">
        <HeatmapHover
          counts={days.map((d) => d.count)}
          start={days[0]?.date ?? ""}
          cell={CELL}
          step={STEP}
          top={TOP}
        >
          <svg
            viewBox={`0 0 ${width} ${height}`}
            width={width}
            height={height}
            role="img"
            aria-label={`GitHub contribution heatmap: ${total} contributions in the last year`}
            className="block max-w-none [direction:ltr]"
          >
            {months.map((m) => (
              <text key={`${m.x}-${m.label}`} x={m.x} y={10} className="fill-subtle font-mono text-[9px]">
                {m.label}
              </text>
            ))}
            {LEVELS.map((l) => (
              <path key={l.level} d={paths.get(l.level)} className={l.className} />
            ))}
          </svg>
        </HeatmapHover>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-subtle">
        <p>
          <span className="text-foreground">{total}</span> contributions in the last year
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden>
            Less
            <svg width={5 * 13} height={10} viewBox={`0 0 ${5 * 13} 10`}>
              {LEVELS.map((l, i) => (
                <rect key={l.level} x={i * 13} width={10} height={10} rx={2} className={l.className} />
              ))}
            </svg>
            More
          </span>
          <ExternalLink
            href={profileUrl}
            className="inline-flex items-center gap-1 text-muted transition-colors duration-150 hover:text-accent-text"
          >
            View profile
            <ArrowUpRight className="size-3.5" aria-hidden />
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}
