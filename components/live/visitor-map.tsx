import { Row } from "@/components/layout/row";
import { COUNTRY_CELLS, LAND_ROWS, MAP_COLS, MAP_ROWS } from "@/lib/world-map-data";
import { getVisitorStats, type VisitorStats } from "@/lib/live/stats";

const GAP = 10;
const MAX_CHIPS = 12;
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
const numberFmt = new Intl.NumberFormat("en-IN");

const dot = (index: number) => {
  const x = (index % MAP_COLS) * GAP + GAP / 2;
  const y = Math.floor(index / MAP_COLS) * GAP + GAP / 2;
  return `M${x} ${y}h0`;
};

/** Every land dot as one path: round line caps on zero-length segments draw circles. */
const LAND_PATH = LAND_ROWS.flatMap((row, r) =>
  [...row].flatMap((ch, c) => (ch === "#" ? [dot(r * MAP_COLS + c)] : [])),
).join("");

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
  const highlight = visited.flatMap((c) => COUNTRY_CELLS[c.code] ?? []).map(dot).join("");
  const n = stats.countries.length;

  return (
    <Row as="section" aria-labelledby="visitors-heading" innerClassName="py-10">
      <h2 id="visitors-heading" className="sr-only">
        Visitors
      </h2>
      <svg
        viewBox={`0 0 ${MAP_COLS * GAP} ${MAP_ROWS * GAP}`}
        className="h-auto w-full"
        role="img"
        aria-label={`World map highlighting the ${n} ${n === 1 ? "country" : "countries"} visitors came from`}
        strokeLinecap="round"
      >
        <path d={LAND_PATH} className="stroke-foreground/20" strokeWidth={4} />
        <path d={highlight} className="stroke-accent" strokeWidth={5.5} />
      </svg>
      <p className="mt-6 font-mono text-xs text-subtle">
        <span className="text-foreground">{numberFmt.format(stats.views)}</span> unique daily visits
        from <span className="text-foreground">{n}</span> {n === 1 ? "country" : "countries"}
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
    </Row>
  );
}
