import "server-only";
import { Redis } from "@upstash/redis";
import { readSecret } from "@/lib/env";

/** Returns a client only when both Upstash env vars are present; callers render nothing otherwise. */
export function getRedis(): Redis | null {
  const url = readSecret("UPSTASH_REDIS_REST_URL");
  const token = readSecret("UPSTASH_REDIS_REST_TOKEN");
  if (!url || !token) return null;
  return new Redis({ url, token, cache: "default", automaticDeserialization: true });
}

export const KEYS = {
  total: "pv:total",
  countries: "pv:countries",
  seen: (day: string, hash: string) => `pv:seen:${day}:${hash}`,
} as const;
