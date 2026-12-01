import { Row } from "@/components/layout/row";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/layout/section-heading";
import { site } from "@/content/site";
import { getContributions } from "@/lib/live/github";
import { ContributionHeatmap } from "./contribution-heatmap";

/** Renders nothing (no empty section) when the token is missing or GitHub fails. */
export async function GitHubSection() {
  const calendar = await getContributions(site.githubUsername);
  if (!calendar) return null;
  return (
    <Row as="section" aria-labelledby="github-heading" innerClassName="py-12">
      <Reveal>
        <SectionHeading id="github-heading" title="GitHub activity" />
        <ContributionHeatmap calendar={calendar} profileUrl={`https://github.com/${site.githubUsername}`} />
      </Reveal>
    </Row>
  );
}
