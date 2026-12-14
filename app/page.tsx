import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import Link from "next/link";
import { GitHubSection } from "@/components/live/github-section";
import { Row } from "@/components/layout/row";
import { Section } from "@/components/layout/section";
import { ProjectGrid } from "@/components/projects/project-grid";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { InfoCard } from "@/components/sections/info-card";
import { SocialGrid } from "@/components/sections/social-grid";
import { Technologies } from "@/components/sections/technologies";
import { site } from "@/content/site";

export default function HomePage() {
  const { sections } = site;
  return (
    <>
      <Hero />
      <Row innerClassName="space-y-3 py-6">
        <InfoCard />
        <SocialGrid />
      </Row>
      <Section id="work" copy={sections.about}>
        <About />
      </Section>
      <Suspense fallback={null}>
        <GitHubSection />
      </Suspense>
      <Section id="skills" copy={sections.skills}>
        <Technologies />
      </Section>
      <Section id="experience" copy={sections.experience}>
        <Experience />
      </Section>
      <Section
        id="projects"
        copy={sections.projects}
        action={
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1 pb-1 text-sm text-muted transition-colors duration-150 hover:text-accent-text"
          >
            View all
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        }
      >
        <ProjectGrid projects={site.projects.slice(0, site.featuredCount)} />
      </Section>
    </>
  );
}
