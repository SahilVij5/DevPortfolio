import { LAND_ROWS, MAP_COLS, MAP_ROWS } from "@/lib/world-map-data";

export const DOT_GAP = 10;
export const MAP_WIDTH = MAP_COLS * DOT_GAP;
export const MAP_HEIGHT = MAP_ROWS * DOT_GAP;

/** Zero-length segment; with round line caps it renders as a dot. */
export function dotSegment(index: number): string {
  const x = (index % MAP_COLS) * DOT_GAP + DOT_GAP / 2;
  const y = Math.floor(index / MAP_COLS) * DOT_GAP + DOT_GAP / 2;
  return `M${x} ${y}h0`;
}

export const LAND_PATH = LAND_ROWS.flatMap((row, r) =>
  [...row].flatMap((ch, c) => (ch === "#" ? [dotSegment(r * MAP_COLS + c)] : [])),
).join("");
