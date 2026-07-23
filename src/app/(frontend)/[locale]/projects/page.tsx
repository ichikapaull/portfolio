import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { getPublicProjects } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/projects",
    title: "Selected work",
    description:
      "Products, systems, experiments, and case studies by Ilyas Dal—presented through problems, decisions, architecture, and honest outcomes.",
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  if (!isEnabledLocale(locale)) notFound();
  const projects = await getPublicProjects(locale);
  return (
    <div className="page-shell">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Work / Case studies</span>
          <h1>Problems, decisions, and the systems between them.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            This is not a wall of screenshots. Each project is an account of
            what needed to change, how I approached it, and what can be said
            honestly about the result.
          </p>
          <a href={`/${locale}/contact?intent=project`}>
            Discuss a similar problem <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <section className="section" aria-labelledby="project-list-title">
        <div className="section-heading">
          <span className="eyebrow">Selected archive</span>
          <div>
            <h2 id="project-list-title">
              Systems with different centers of gravity.
            </h2>
            <p>
              Mentora is the flagship product. Projects with missing media,
              dates, links, or verified metrics say so directly.
            </p>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              index={index}
            />
          ))}
          {projects.length === 0 && (
            <div className="empty-state">
              <h3>The public project archive is being prepared.</h3>
              <p>
                No case study is currently marked published and ready for this
                language.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
