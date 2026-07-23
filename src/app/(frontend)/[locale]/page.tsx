import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { CountUp } from "@/components/ui/CountUp";
import { HeroEnhancement } from "@/components/three/HeroEnhancement";
import { SignalDiagram } from "@/components/three/SignalDiagram";
import { siteConfig } from "@/config/site";
import { draftPosts } from "@/content/posts";
import { services } from "@/content/services";
import { getPublicPosts, getPublicProjects } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    title: siteConfig.name,
    description: siteConfig.description,
  });
}

const statements = [
  "Build intelligent products.",
  "Automate repetitive work.",
  "Turn early ideas into working systems.",
  "Design software around real problems.",
  "Work across product, code, and infrastructure.",
];

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isEnabledLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const [publicProjects, publicPosts] = await Promise.all([
    getPublicProjects(locale),
    getPublicPosts(locale),
  ]);
  const mentora = publicProjects.find((project) => project.slug === "mentora");
  const qrMenu = publicProjects.find(
    (project) => project.slug === "qr-menu-system",
  );
  const stackon = publicProjects.find((project) => project.slug === "stackon");
  const otherFeatured = publicProjects
    .filter(
      (project) =>
        project.featured && !["mentora", "stackon"].includes(project.slug),
    )
    .slice(0, 3);
  const siteUrl = getSiteUrl().toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}#ilyas`,
        name: siteConfig.name,
        url: `${siteUrl}${locale}`,
        jobTitle: siteConfig.title,
        description: siteConfig.description,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        url: siteUrl,
        name: `${siteConfig.name} — Portfolio and Writing`,
        inLanguage: locale,
        creator: { "@id": `${siteUrl}#ilyas` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}${locale}#webpage`,
        url: `${siteUrl}${locale}`,
        name: `${siteConfig.name} — ${siteConfig.title}`,
        inLanguage: locale,
        isPartOf: { "@id": `${siteUrl}#website` },
        about: { "@id": `${siteUrl}#ilyas` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <div className="home-hero page-shell">
        <div className="home-hero__copy">
          <div className="availability">
            <span aria-hidden="true" />
            {siteConfig.availability}
          </div>
          <p className="eyebrow">{siteConfig.title}</p>
          <h1>
            I turn complicated problems into <em>useful software.</em>
          </h1>
          <span className="sr-only">{statements[0]}</span>
          <div className="statement-rotator" aria-hidden="true">
            {statements.map((statement, index) => (
              <span
                key={statement}
                style={{ "--statement-index": index } as React.CSSProperties}
              >
                {statement}
              </span>
            ))}
          </div>
          <p className="home-hero__specialization">
            {siteConfig.specialization}
          </p>
          <div className="button-row">
            <Link
              className="button button--signal"
              href={`/${locale}/projects`}
            >
              Explore selected work <span aria-hidden="true">↘</span>
            </Link>
            <Link className="button" href={`/${locale}/contact?intent=project`}>
              Start a project
            </Link>
            <Link className="text-link" href={`/${locale}/writing`}>
              Read the writing
            </Link>
          </div>
        </div>
        <div className="home-hero__visual">
          <SignalDiagram />
          <HeroEnhancement
            enabled={process.env.NEXT_PUBLIC_ENABLE_THREE === "true"}
          />
        </div>
      </div>

      <div className="page-shell">
        <section
          className="section capability"
          aria-labelledby="capability-title"
        >
          <div className="capability__index">
            <span className="eyebrow">01 / Working range</span>
            <p>
              A product is one system, even when the work crosses many layers.
            </p>
          </div>
          <div className="capability__statement">
            <h2 id="capability-title">
              I follow the problem across the stack.
            </h2>
            <p>
              Product thinking, user experience, frontend, backend, AI
              integrations, automation, infrastructure, and deployment are
              connected decisions—not separate handoffs.
            </p>
            <div className="capability__layers" aria-label="Working range">
              <span>Product</span>
              <span>Experience</span>
              <span>Frontend</span>
              <span>Backend</span>
              <span>AI</span>
              <span>Automation</span>
              <span>Infrastructure</span>
              <span>Delivery</span>
            </div>
          </div>
        </section>

        {mentora && (
          <section
            className="section mentora-feature"
            aria-labelledby="mentora-title"
          >
            <div className="section-heading">
              <div>
                <span className="eyebrow">02 / Flagship product</span>
              </div>
              <div>
                <span className="status-pill">{mentora.stageLabel}</span>
                <h2 id="mentora-title">
                  Mentora starts with the school, not the model.
                </h2>
              </div>
            </div>
            <div className="mentora-feature__grid">
              <ProjectVisual project={mentora} />
              <div className="mentora-feature__copy">
                <p className="lead">{mentora.longSummary}</p>
                <dl>
                  <div>
                    <dt>The problem</dt>
                    <dd>{mentora.problem}</dd>
                  </div>
                  <div>
                    <dt>The direction</dt>
                    <dd>{mentora.solution}</dd>
                  </div>
                </dl>
                <Link className="button" href={`/${locale}/projects/mentora`}>
                  Read the Mentora case study <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </section>
        )}

        <section
          className="section selected-work"
          aria-labelledby="selected-work-title"
        >
          <div className="section-heading">
            <span className="eyebrow">03 / Selected evidence</span>
            <div>
              <h2 id="selected-work-title">
                Different problems deserve different systems.
              </h2>
              <p>
                The work is presented through constraints, decisions, and
                intended outcomes. Technology is part of the evidence, not the
                headline.
              </p>
            </div>
          </div>
          <div className="project-list">
            {otherFeatured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                index={index}
              />
            ))}
          </div>
          {qrMenu?.evidence?.[0] && (
            <div className="proof-strip">
              <div>
                <span className="proof-strip__number">
                  <CountUp value={Number(qrMenu.evidence[0].value)} />
                </span>
                <span>{qrMenu.evidence[0].label}</span>
              </div>
              <p>
                {qrMenu.evidence[0].context} No further business metric is
                implied.
              </p>
              <Link href={`/${locale}/projects/qr-menu-system`}>
                See the QR Menu system <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </section>

        <section
          className="section services-preview"
          aria-labelledby="services-title"
        >
          <div className="section-heading">
            <span className="eyebrow">04 / Client work</span>
            <div>
              <h2 id="services-title">
                Bring the problem. We will make the system smaller.
              </h2>
              <p>
                I work with founders, small and medium-sized businesses,
                startups, and focused corporate teams on selected remote
                projects.
              </p>
            </div>
          </div>
          <div className="service-lines">
            {services.slice(0, 6).map((service, index) => (
              <Link
                key={service.slug}
                href={`/${locale}/services#${service.slug}`}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{service.title}</strong>
                <small>{service.summary}</small>
                <i aria-hidden="true">↗</i>
              </Link>
            ))}
          </div>
          <Link className="button" href={`/${locale}/services`}>
            See services and engagement models
          </Link>
        </section>

        <section
          className="section writing-preview"
          aria-labelledby="writing-title"
        >
          <div className="section-heading">
            <span className="eyebrow">05 / Writing</span>
            <div>
              <h2 id="writing-title">Notes from the work behind the work.</h2>
              <p>
                Long-form thinking about software engineering, infrastructure,
                products, AI, automation, entrepreneurship, and a life that
                moves with the work.
              </p>
            </div>
          </div>
          <div className="writing-preview__grid">
            {publicPosts.slice(0, 2).map((post) => (
              <article key={post.slug}>
                <span className="status-pill">{post.statusLabel}</span>
                <p className="post-meta">
                  {post.contentType} · {post.readingMinutes} min read
                </p>
                <h3>
                  <Link href={`/${locale}/writing/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
            {process.env.CONTENT_SOURCE !== "cms" && (
              <div className="draft-desk">
                <span className="eyebrow">On the draft desk</span>
                {draftPosts.slice(0, 3).map((post) => (
                  <div key={post.slug}>
                    <span>{post.contentType}</span>
                    <strong>{post.title}</strong>
                    <small>Draft — not published</small>
                  </div>
                ))}
              </div>
            )}
            {publicPosts.length === 0 && (
              <div className="empty-state">
                <h3>The publication is being prepared.</h3>
                <p>
                  No piece is currently marked published and ready for this
                  language.
                </p>
              </div>
            )}
          </div>
          <Link className="button" href={`/${locale}/writing`}>
            Open the publication
          </Link>
        </section>

        <section
          className="section stackon-preview"
          aria-labelledby="stackon-title"
        >
          <div>
            <span className="eyebrow">06 / Founder context</span>
            <span className="stackon-wordmark">
              Stack<span>ON</span>
            </span>
          </div>
          <div>
            <h2 id="stackon-title">
              A company surface, directly connected to the person doing the
              work.
            </h2>
            <p>
              {stackon?.longSummary ??
                "StackON is the software company I founded and operate for product development and selected client work."}
            </p>
            <Link className="button" href={`/${locale}/stackon`}>
              How StackON fits <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
