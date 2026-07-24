import Image from "next/image";

import type { Project } from "@/types/content";

export function ProjectVisual({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  if (project.cover) {
    return (
      <figure
        className={`project-visual project-visual--media${compact ? " project-visual--compact" : ""}`}
      >
        <Image
          src={project.cover.url}
          alt={project.cover.alt}
          fill
          sizes={
            compact
              ? "(max-width: 760px) calc(100vw - 2rem), 44vw"
              : "(max-width: 920px) calc(100vw - 2rem), 48vw"
          }
          unoptimized
        />
        {project.cover.caption && (
          <figcaption>{project.cover.caption}</figcaption>
        )}
      </figure>
    );
  }
  return (
    <div
      className={`project-visual project-visual--${project.theme}${compact ? " project-visual--compact" : ""}`}
      role="img"
      aria-label={`${project.title} için soyut sistem kompozisyonu; gerçek ürün görseli henüz mevcut değil.`}
    >
      <span className="project-visual__label">
        {project.title} / {String(project.order).padStart(2, "0")}
      </span>
      <div className="project-visual__path">
        <i />
        <i />
        <i />
        <i />
      </div>
      <strong>{project.capabilities[0] ?? "Sistem"}</strong>
      <small>
        Görsel yer tutucu
        <br />
        Gerçek medya bekleniyor
      </small>
    </div>
  );
}
