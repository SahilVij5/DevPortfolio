import "server-only";
import { createHash } from "node:crypto";
import { readSecret } from "@/lib/env";
import { isBot, isPrefetch } from "@/lib/live/bots";
import { KEYS, getRedis } from "@/lib/live/redis";

const TWO_DAYS = 60 * 60 * 48;

function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}

/**
 * Counts one view per visitor per day. Only a salted SHA-256 of IP + user agent + date
 * is stored (and expires after 48h); raw IPs are never written anywhere.
 */
export async function POST(request: Request): Promise<Response> {
  const noContent = new Response(null, { status: 204 });
  const { headers } = request;
  // `next dev` never writes, so local work doesn't inflate the real counter.
  if (process.env.NODE_ENV === "development") return noContent;
  const redis = getRedis();
  if (!redis) return noContent;

  const ua = headers.get("user-agent");
  const site = headers.get("sec-fetch-site");
  if (isBot(ua) || isPrefetch(headers) || (site !== null && site !== "same-origin")) {
    return noContent;
  }

  const day = new Date().toISOString().slice(0, 10);
  const salt = readSecret("UPSTASH_REDIS_REST_TOKEN") ?? "";
  const hash = createHash("sha256")
    .update(`${salt}|${clientIp(headers)}|${ua}|${day}`)
    .digest("hex");

  try {
    const fresh = await redis.set(KEYS.seen(day, hash), 1, { nx: true, ex: TWO_DAYS });
    if (fresh !== "OK") return noContent;

    const country = headers.get("x-vercel-ip-country")?.toUpperCase();
    const tx = redis.pipeline().incr(KEYS.total);
    if (country && /^[A-Z]{2}$/.test(country) && country !== "XX") {
      tx.zincrby(KEYS.countries, 1, country);
    }
    await tx.exec();
  } catch {
    // Analytics must never break the page.
  }
  return noContent;
}
