import Link from "next/link";

import type { Locale, Project } from "@/types/content";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({
  project,
  locale,
  index,
}: {
  project: Project;
  locale: Locale;
  index: number;
}) {
  return (
    <article className={`project-card project-card--${index % 3}`}>
      <Link
        href={`/${locale}/projects/${project.slug}`}
        className="project-card__visual"
        aria-label={`Open ${project.title} case study`}
        data-umami-event="Project opened"
        data-umami-event-project={project.title}
      >
        <ProjectVisual project={project} compact />
      </Link>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className="status-pill">{project.stageLabel}</span>
        </div>
        <h3>
          <Link
            href={`/${locale}/projects/${project.slug}`}
            data-umami-event="Project opened"
            data-umami-event-project={project.title}
          >
            {project.title}
          </Link>
        </h3>
        <p>{project.summary}</p>
        <ul aria-label="Capabilities">
          {project.capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
