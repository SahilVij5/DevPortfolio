import { site, type ExperienceItem } from "@/content/site";

const PLACEHOLDER = /\[[A-Z0-9_]+\]/;

/** False for empty strings and unfilled `[PLACEHOLDER]` values, which must never be rendered. */
export function isFilled(value: string | undefined): value is string {
  return Boolean(value) && !PLACEHOLDER.test(value as string);
}

/** Social links with a real URL (an unfilled LinkedIn placeholder is dropped). */
export const socials = site.socials.filter((s) => isFilled(s.href));

export function formatPeriod({ start, end }: Pick<ExperienceItem, "start" | "end">) {
  return isFilled(start) ? `${start} – ${end}` : `Until ${end}`;
}
