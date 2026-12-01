import { LAND_PATH, MAP_HEIGHT, MAP_WIDTH } from "@/lib/map/dots";

/**
 * Static land-dot layer for the visitor map, prerendered at build time and cached
 * by the browser/CDN, so the page HTML only carries the highlighted dots.
 */
export function GET(): Response {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}"><path d="${LAND_PATH}" stroke="#000" stroke-width="5" stroke-linecap="round"/></svg>`;
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
