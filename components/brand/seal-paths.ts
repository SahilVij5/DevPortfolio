/**
 * Geometry for the hanko seal: a square frame containing the katakana サ ("Sa").
 * Drawn as strokes (not text) so it renders identically everywhere,
 * including favicons and the generated OG image.
 */
export const SEAL_VIEWBOX = "0 0 32 32";

export const SEAL_FRAME = { x: 2.5, y: 2.5, size: 27, radius: 3.5 } as const;

export const SEAL_GLYPH_PATHS = [
  "M7.5 13.25H24.5",
  "M12.5 8.25V18",
  "M19.5 8.25V18.25C19.5 22.5 17.25 25 13.25 26",
] as const;
