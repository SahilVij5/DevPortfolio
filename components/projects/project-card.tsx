import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/content/site";
import { ProjectArt } from "./project-art";
import { StatusBadge } from "./status-badge";
import { TagList } from "./tag-list";

type ProjectCardProps = {
  project: Project;
  /** h3 under a section heading on the home page; h2 on the /projects index. */
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, headingLevel: Heading = "h3" }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line transition-colors duration-200 hover:border-foreground/40">
      <div className="relative aspect-[2/1] overflow-hidden border-b border-line bg-surface">
        <div aria-hidden className="dot-matrix absolute inset-0 opacity-70" />
        <ProjectArt
          kind={project.art}
          logotype={project.logotype}
          className="relative size-full transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden
          className="absolute top-3 left-3 rounded border border-line bg-background/80 px-1.5 py-0.5 font-mono text-[0.6rem] tracking-[0.15em] text-subtle uppercase"
        >
          {project.title}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <Heading className="font-semibold tracking-tight">
            {/* Stretched link: the whole card is clickable, but only the title is announced. */}
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </Heading>
          <StatusBadge status={project.status} />
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
        <ul aria-label="Engineering highlights" className="flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="rounded-md border border-dashed border-line-strong px-2 py-1 text-xs font-semibold"
            >
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-4 pt-2">
          <TagList tags={project.tags} />
          <p
            aria-hidden
            className="inline-flex items-center gap-1 text-sm text-muted transition-colors duration-150 group-hover:text-accent-text"
          >
            Read case study
            <ArrowUpRight className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </p>
        </div>
      </div>
    </article>
  );
}
