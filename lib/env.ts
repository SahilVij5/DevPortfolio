import "server-only";

/**
 * The only place secrets are read. Server-only (importing this from a client
 * component fails the build), and none of the keys use a NEXT_PUBLIC_ prefix,
 * so they are never inlined into browser JavaScript.
 */
const FEATURES = {
  UPSTASH_REDIS_REST_URL: "view counter and visitor map",
  UPSTASH_REDIS_REST_TOKEN: "view counter and visitor map",
  GITHUB_TOKEN: "GitHub heatmap",
} as const;

export type SecretKey = keyof typeof FEATURES;

const warned = new Set<SecretKey>();

/** Returns the value, or undefined (with a one-line dev warning naming the key, never a value). */
export function readSecret(key: SecretKey): string | undefined {
  const value = process.env[key]?.trim();
  if (!value && process.env.NODE_ENV === "development" && !warned.has(key)) {
    warned.add(key);
    console.warn(`[portfolio] ${key} is not set; ${FEATURES[key]} hidden. Add it to .env.local.`);
  }
  return value || undefined;
}

/** Dev-only diagnostic for a failed upstream call. Logs a label and status, never request details. */
export function devWarn(message: string) {
  if (process.env.NODE_ENV === "development") console.warn(`[portfolio] ${message}`);
}
