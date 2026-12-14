import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import { Row } from "@/components/layout/row";
import { ProjectArt } from "@/components/projects/project-art";
import { StatusBadge } from "@/components/projects/status-badge";
import { TagList } from "@/components/projects/tag-list";
import { ExternalLink } from "@/components/ui/external-link";
import { getAdjacentProjects, getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

/** Shown only during client navigation before the prerendered page arrives. */
function CaseStudySkeleton() {
  return (
    <Row innerClassName="py-10">
      <div className="h-4 w-24 rounded bg-surface" />
      <div className="mt-6 h-8 w-64 rounded bg-surface" />
      <div className="mt-4 h-4 w-full max-w-md rounded bg-surface" />
    </Row>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudyPage params={params} />
    </Suspense>
  );
}

async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: CaseStudy } = (await import(`@/content/projects/${slug}.mdx`)) as {
    default: ComponentType;
  };
  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article>
      <Row innerClassName="py-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle transition-colors duration-150 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          All projects
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{project.title}</h1>
          <StatusBadge status={project.status} />
        </div>
        <p className="mt-3 max-w-xl text-muted">{project.summary}</p>
        <ul aria-label="Engineering highlights" className="mt-5 flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="rounded-md border border-dashed border-line-strong px-2 py-1 text-xs font-semibold"
            >
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <TagList tags={project.tags} />
          {project.liveUrl && (
            <ExternalLink
              href={project.liveUrl}
              className="inline-flex items-center gap-1 text-sm text-muted transition-colors duration-150 hover:text-accent-text"
            >
              Visit live site
              <ArrowUpRight className="size-3.5" aria-hidden />
            </ExternalLink>
          )}
        </div>
      </Row>
      <Row innerClassName="px-0 sm:px-0">
        <div className="relative bg-surface/60">
          <div aria-hidden className="dot-matrix absolute inset-0 opacity-70" />
          <ProjectArt
            kind={project.art}
            logotype={project.logotype}
            className="relative mx-auto aspect-[2/1] w-full max-w-xl"
          />
        </div>
      </Row>
      <Row innerClassName="py-12">
        <div className="max-w-2xl text-[0.95rem]">
          <CaseStudy />
        </div>
      </Row>
      <Row innerClassName="py-8">
        <nav aria-label="More projects" className="grid grid-cols-2 gap-3">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group rounded-lg border border-line px-4 py-3 transition-colors duration-150 hover:border-line-strong"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-subtle">
                <ArrowLeft className="size-3" aria-hidden /> Previous
              </span>
              <span className="mt-1 block text-sm font-medium">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-lg border border-line px-4 py-3 text-right transition-colors duration-150 hover:border-line-strong"
            >
              <span className="inline-flex items-center gap-1 font-mono text-xs text-subtle">
                Next <ArrowRight className="size-3" aria-hidden />
              </span>
              <span className="mt-1 block text-sm font-medium">{next.title}</span>
            </Link>
          )}
        </nav>
      </Row>
    </article>
  );
}
