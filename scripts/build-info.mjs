/**
 * Writes lib/generated/build-info.json with the date of the latest git commit, for the
 * footer's "Last updated" line. Runs before `next dev` and `next build`.
 *
 * Order: local git → GitHub API for the commit Vercel is building (Vercel builds have
 * no .git directory; the repo is public, so no token is needed) → build time.
 */
import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

function fromGit() {
  try {
    const out = execSync("git log -1 --format=%cI", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    return out || null;
  } catch {
    return null;
  }
}

async function fromGitHub() {
  const { VERCEL_GIT_REPO_OWNER: owner, VERCEL_GIT_REPO_SLUG: repo, VERCEL_GIT_COMMIT_SHA: sha } =
    process.env;
  if (!owner || !repo || !sha) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits/${sha}`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.commit?.committer?.date ?? null;
  } catch {
    return null;
  }
}

const lastUpdated = fromGit() ?? (await fromGitHub()) ?? new Date().toISOString();
mkdirSync(new URL("../lib/generated/", import.meta.url), { recursive: true });
writeFileSync(
  new URL("../lib/generated/build-info.json", import.meta.url),
  JSON.stringify({ lastUpdated }, null, 2) + "\n",
);
