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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line transition-colors duration-200 hover:border-line-strong">
      <div className="dot-matrix border-b border-line bg-surface/40 px-6 py-4">
        <ProjectArt
          kind={project.art}
          className="mx-auto h-24 w-full transition-colors duration-200 group-hover:text-foreground"
        />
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
            <ArrowUpRight className="size-3.5" />
          </p>
        </div>
      </div>
    </article>
  );
}
