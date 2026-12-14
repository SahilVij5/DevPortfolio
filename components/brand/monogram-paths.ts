/**
 * Geometry for the "SV" monogram mark, drawn as strokes so it renders identically
 * in the nav, footer, favicon (`app/icon.svg`) and OG image without loading a font.
 */
export const MONOGRAM_VIEWBOX = "0 0 32 32";

export const MONOGRAM_COLORS = {
  square: "#141416",
  border: "rgba(255,255,255,0.14)",
  letters: "#EDEDEC",
} as const;

export const MONOGRAM_STROKE = 2.1;

export const MONOGRAM_PATHS = [
  // S
  "M14.1 11.6C13.4 10.65 12.3 10.1 11 10.1C9.2 10.1 7.95 11.15 7.95 12.6C7.95 14.15 9.15 14.8 11.05 15.4C13 16 14.3 16.85 14.3 18.75C14.3 20.65 12.8 21.9 10.85 21.9C9.35 21.9 8.1 21.25 7.4 20.15",
  // V
  "M17.6 10.1L20.95 21.9L24.3 10.1",
] as const;
