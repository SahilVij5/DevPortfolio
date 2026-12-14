import { Section } from "@/components/layout/section";
import { site } from "@/content/site";
import { getContributions } from "@/lib/live/github";
import { ContributionHeatmap } from "./contribution-heatmap";

/** Renders nothing (no empty section) when the token is missing or GitHub fails. */
export async function GitHubSection() {
  const calendar = await getContributions(site.githubUsername);
  if (!calendar) return null;
  return (
    <Section id="github" copy={site.sections.github}>
      <ContributionHeatmap calendar={calendar} profileUrl={`https://github.com/${site.githubUsername}`} />
    </Section>
  );
}
