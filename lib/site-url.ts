import { site } from "@/content/site";

/**
 * Absolute base URL for canonical links, sitemap, and OG tags.
 * Uses `site.url` once the placeholder is replaced, otherwise Vercel's production
 * domain, otherwise localhost for development.
 */
function resolveSiteUrl(): string {
  if (/^https?:\/\//.test(site.url)) return site.url.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
