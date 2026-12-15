import "server-only";
import { cacheLife } from "next/cache";
import { devWarn, readSecret } from "@/lib/env";

export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export type ContributionDay = { date: string; count: number; level: ContributionLevel };
export type ContributionCalendar = { total: number; weeks: ContributionDay[][] };

type GraphQLResponse = {
  data?: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: ContributionLevel;
            }[];
          }[];
        };
      };
    } | null;
  };
};

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

/** Last year of contributions. Cached for an hour; returns null without a token or on any failure. */
export async function getContributions(login: string): Promise<ContributionCalendar | null> {
  "use cache";
  cacheLife("hours");

  const token = readSecret("GITHUB_TOKEN");
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
    });
    if (!res.ok) {
      devWarn(`GitHub contributions request failed (HTTP ${res.status}); heatmap hidden.`);
      return null;
    }
    const json = (await res.json()) as GraphQLResponse;
    const cal = json.data?.user?.contributionsCollection.contributionCalendar;
    if (!cal) {
      devWarn("GitHub contributions response had no calendar; heatmap hidden.");
      return null;
    }
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: d.contributionLevel,
        })),
      ),
    };
  } catch {
    devWarn("GitHub contributions request failed (network); heatmap hidden.");
    return null;
  }
}
