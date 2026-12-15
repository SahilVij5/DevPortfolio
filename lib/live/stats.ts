import "server-only";
import { cacheLife } from "next/cache";
import { devWarn } from "@/lib/env";
import { KEYS, getRedis } from "./redis";

export type CountryCount = { code: string; count: number };
export type VisitorStats = { views: number; countries: CountryCount[] };

/**
 * Totals for the nav counter and footer map. Cached for about a minute so pages
 * stay static and Redis is read at most once per minute, not once per visitor.
 */
export async function getVisitorStats(): Promise<VisitorStats | null> {
  "use cache";
  cacheLife("minutes");

  const redis = getRedis();
  if (!redis) return null;

  try {
    const [views, flat] = await Promise.all([
      redis.get<number>(KEYS.total),
      redis.zrange<(string | number)[]>(KEYS.countries, 0, -1, { rev: true, withScores: true }),
    ]);
    const countries: CountryCount[] = [];
    for (let i = 0; i + 1 < flat.length; i += 2) {
      countries.push({ code: String(flat[i]), count: Number(flat[i + 1]) });
    }
    return { views: Number(views ?? 0), countries };
  } catch {
    devWarn("Upstash read failed; view counter and visitor map hidden.");
    return null;
  }
}
