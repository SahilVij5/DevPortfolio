import { SpecRow } from "@/components/layout/spec-row";
import { COUNTRY_CELLS } from "@/lib/world-map-data";
import { MAP_HEIGHT, MAP_WIDTH, dotSegment } from "@/lib/map/dots";
import { getVisitorStats, type VisitorStats } from "@/lib/live/stats";

const MAX_CHIPS = 12;
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const numberFmt = new Intl.NumberFormat("en-IN");

function flag(code: string): string {
  return String.fromCodePoint(...[...code].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));
}

function countryName(code: string): string {
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

export async function VisitorMap() {
  const stats = await getVisitorStats();
  if (!stats || stats.countries.length === 0) return null;
  return <VisitorMapView stats={stats} />;
}

export function VisitorMapView({ stats }: { stats: VisitorStats }) {
  const visited = stats.countries.filter((c) => COUNTRY_CELLS[c.code]);
  const highlight = visited
    .flatMap((c) => COUNTRY_CELLS[c.code] ?? [])
    .map(dotSegment)
    .join("");
  const n = stats.countries.length;

  return (
    <SpecRow label="Visitors" as="section" labelledBy="visitors-heading">
      <h2 id="visitors-heading" className="sr-only">
        Visitors
      </h2>
      <div className="relative" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
        {/* Land layer: cached static SVG used as a mask so its colour follows the theme. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-foreground/20 [mask-image:url(/world-dots.svg)] [mask-size:100%_100%] [mask-repeat:no-repeat]"
        />
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="absolute inset-0 size-full"
          role="img"
          aria-label={`World map highlighting the ${n} ${n === 1 ? "country" : "countries"} visitors came from`}
          strokeLinecap="round"
        >
          <path d={highlight} className="stroke-accent" strokeWidth={6.5} />
        </svg>
      </div>
      {/* The only place this summary appears. Visitors are counted once per day. */}
      <p className="mt-6 font-mono text-xs text-subtle">
        <span className="text-foreground">{numberFmt.format(stats.views)}</span>{" "}
        {stats.views === 1 ? "visitor" : "visitors"} from <span className="text-foreground">{n}</span>{" "}
        {n === 1 ? "country" : "countries"}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {stats.countries.slice(0, MAX_CHIPS).map((c) => (
          <li
            key={c.code}
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[0.7rem] text-muted"
          >
            <span aria-hidden>{flag(c.code)}</span>
            {countryName(c.code)}
            <span className="tabular-nums text-subtle">{numberFmt.format(c.count)}</span>
          </li>
        ))}
        {n > MAX_CHIPS && (
          <li className="px-2 py-1 font-mono text-[0.7rem] text-subtle">+{n - MAX_CHIPS} more</li>
        )}
      </ul>
    </SpecRow>
  );
}
