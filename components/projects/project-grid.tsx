import type { Project } from "@/content/site";
import { ProjectCard } from "./project-card";

type ProjectGridProps = { projects: Project[]; headingLevel?: "h2" | "h3" };

export function ProjectGrid({ projects, headingLevel }: ProjectGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
