import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import Link from "next/link";
import { GitHubSection } from "@/components/live/github-section";
import { DotPanel } from "@/components/layout/dot-panel";
import { Row } from "@/components/layout/row";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProjectGrid } from "@/components/projects/project-grid";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { InfoCard } from "@/components/sections/info-card";
import { SocialGrid } from "@/components/sections/social-grid";
import { Technologies } from "@/components/sections/technologies";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Row innerClassName="py-0">
        <DotPanel />
      </Row>
      <Row innerClassName="py-12 sm:py-14">
        <Hero />
      </Row>
      <Row innerClassName="space-y-4 py-8">
        <InfoCard />
        <SocialGrid />
      </Row>
      <Row as="section" aria-labelledby="work-heading" id="work" innerClassName="py-12">
        <Reveal>
          <SectionHeading id="work-heading" title="What I do" />
          <About />
        </Reveal>
      </Row>
      <Suspense fallback={null}>
        <GitHubSection />
      </Suspense>
      <Row as="section" aria-labelledby="stack-heading" innerClassName="py-12">
        <Reveal>
          <SectionHeading id="stack-heading" title="Technologies" />
          <Technologies />
        </Reveal>
      </Row>
      <Row as="section" aria-labelledby="experience-heading" id="experience" innerClassName="py-12">
        <Reveal>
          <SectionHeading id="experience-heading" title="Experience" />
          <Experience />
        </Reveal>
      </Row>
      <Row as="section" aria-labelledby="projects-heading" id="projects" innerClassName="py-12">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <SectionHeading id="projects-heading" title="Featured projects" />
            <Link
              href="/projects"
              className="mb-6 inline-flex shrink-0 items-center gap-1 text-sm text-muted transition-colors duration-150 hover:text-accent-text"
            >
              View all
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <ProjectGrid projects={site.projects.slice(0, site.featuredCount)} />
        </Reveal>
      </Row>
    </>
  );
}
