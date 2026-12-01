import type { Metadata } from "next";
import { Row } from "@/components/layout/row";
import { ProjectGrid } from "@/components/projects/project-grid";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies of payment, fintech, and commerce products built end-to-end.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <Row innerClassName="py-12">
        <p className="font-mono text-xs text-subtle">Projects</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Things I&apos;ve shipped</h1>
        <p className="mt-3 max-w-xl text-muted">
          Production payment, fintech, and commerce platforms. Each case study covers the problem, what I
          built, and the engineering decisions behind it.
        </p>
      </Row>
      <Row innerClassName="py-10">
        <ProjectGrid projects={projects} headingLevel="h2" />
      </Row>
    </>
  );
}
