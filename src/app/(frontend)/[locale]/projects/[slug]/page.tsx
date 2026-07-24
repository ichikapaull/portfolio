import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { getPublicProject, getPublicProjects } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = isEnabledLocale(locale) ? locale : "tr";
  const project = await getPublicProject(safeLocale, slug);
  if (!project) return {};
  const description =
    project.slug === "mentora"
      ? `${project.summary} Şu anda geliştirme aşamasında.`
      : project.summary;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: `/projects/${project.slug}`,
    title: `${project.title} vaka çalışması`,
    description,
    noIndex: (await draftMode()).isEnabled,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  if (!isEnabledLocale(locale)) notFound();
  const projects = await getPublicProjects(locale);
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const canonical = new URL(
    `/${locale}/projects/${project.slug}`,
    getSiteUrl(),
  ).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ana sayfa",
            item: new URL(`/${locale}`, getSiteUrl()).toString(),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projeler",
            item: new URL(`/${locale}/projects`, getSiteUrl()).toString(),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": "WebPage",
        name: `${project.title} vaka çalışması`,
        url: canonical,
        inLanguage: locale,
        description: project.summary,
        about: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
        },
      },
    ],
  };
  const allSections = [...project.overview, ...project.technical];

  return (
    <article className={`case-study case-study--${project.theme}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <div className="page-shell">
        <nav className="breadcrumbs" aria-label="Sayfa yolu">
          <Link href={`/${locale}`}>Ana sayfa</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/projects`}>Projeler</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <header className="case-hero">
          <div className="case-hero__copy">
            <span className="status-pill">{project.stageLabel}</span>
            <p className="eyebrow">
              Vaka çalışması / {String(project.order).padStart(2, "0")}
            </p>
            <h1>{project.title}</h1>
            <p className="case-hero__summary">{project.longSummary}</p>
            <dl>
              <div>
                <dt>Rol</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Yetkinlikler</dt>
                <dd>{project.capabilities.join(" · ")}</dd>
              </div>
              <div>
                <dt>Repository</dt>
                <dd>
                  {project.privateRepository
                    ? "Özel repository"
                    : project.repositoryUrl
                      ? "Herkese açık repository"
                      : "Bağlantı paylaşılmadı"}
                </dd>
              </div>
            </dl>
          </div>
          <ProjectVisual project={project} />
        </header>
      </div>

      <div className="case-nav-wrap">
        <nav className="case-nav" aria-label="Bu vaka çalışmasında">
          <span>İçindekiler</span>
          <a href="#overview">Genel bakış</a>
          <a
            href="#technical-deep-dive"
            data-umami-event="Case study deep dive opened"
            data-umami-event-project={project.title}
          >
            Teknik detaylar
          </a>
          {allSections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="page-shell case-body">
        <section id="overview" className="case-section case-overview">
          <div>
            <span className="eyebrow">Genel bakış</span>
            <h2>Çözülmeye değer problem</h2>
          </div>
          <div>
            <p className="lead">{project.problem}</p>
            <h3>Yaklaşım</h3>
            <p>{project.solution}</p>
            {project.evidence?.map((evidence) => (
              <div className="case-evidence" key={evidence.value}>
                <strong>{evidence.value}</strong>
                <span>{evidence.label}</span>
                <p>{evidence.context}</p>
              </div>
            ))}
          </div>
        </section>
        {project.overview.map((section) => (
          <section id={section.id} className="case-section" key={section.id}>
            <div>
              <span className="eyebrow">
                Genel bakış / {section.id.replaceAll("-", " ")}
              </span>
              <h2>{section.title}</h2>
            </div>
            <div className="prose">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
        <div id="technical-deep-dive" className="technical-divider">
          <span className="eyebrow">Teknik detaylar</span>
          <h2>Arayüzün arkasındaki kararlar.</h2>
          <p>
            İçeriğin tamamı bu dokümanda yer alır. Bağlantılar gizli sekmeler
            değil, sayfa içi geçişlerdir.
          </p>
        </div>
        {project.technical.map((section) => (
          <section id={section.id} className="case-section" key={section.id}>
            <div>
              <span className="eyebrow">
                Teknik / {section.id.replaceAll("-", " ")}
              </span>
              <h2>{section.title}</h2>
            </div>
            <div className="prose">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
        {project.gallery && project.gallery.length > 0 && (
          <section
            className="case-gallery"
            aria-label={`${project.title} galerisi`}
          >
            {project.gallery.map((asset) => (
              <figure key={asset.url}>
                <Image
                  src={asset.url}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  sizes="(max-width: 760px) calc(100vw - 2rem), 46vw"
                  unoptimized
                />
                {asset.caption && <figcaption>{asset.caption}</figcaption>}
              </figure>
            ))}
          </section>
        )}
        {project.missing.length > 0 && (
          <section className="case-section missing-register">
            <div>
              <span className="eyebrow">Dürüst yer tutucu</span>
              <h2>Henüz eksik olanlar</h2>
            </div>
            <div>
              <p>
                Gerçek kaynak materyali sağlandığında bu vaka çalışması
                genişleyecek. Aşağıdakilerin hiçbiri sahte varlık veya tahminî
                değerle temsil edilmiyor.
              </p>
              <ul>
                {project.missing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <section className="case-stack">
          <span className="eyebrow">Bilinen teknik yığın</span>
          {project.stack.length > 0 ? (
            <ul>
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>Teknik yığın detayları henüz paylaşılmadı.</p>
          )}
        </section>
        <nav className="case-next" aria-label="Sonraki proje">
          <span>Sonraki vaka çalışması</span>
          <Link href={`/${locale}/projects/${next?.slug ?? projects[0]!.slug}`}>
            <strong>{next?.title ?? projects[0]!.title}</strong>
            <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
