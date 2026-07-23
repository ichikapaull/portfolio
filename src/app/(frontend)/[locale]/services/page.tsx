import type { Metadata } from "next";
import Link from "next/link";

import { getPublicServices } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/services",
    title: "Services",
    description:
      "AI, automation, SaaS MVP, custom web application, backend, modernization, DevOps, deployment, and technical consulting services from Ilyas Dal.",
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const { engagements, services } = await getPublicServices(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Ilyas Dal — Software product services",
    url: new URL(`/${locale}/services`, getSiteUrl()).toString(),
    provider: { "@type": "Person", name: "Ilyas Dal" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
        },
      })),
    },
  };
  return (
    <div className="page-shell services-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <header className="page-intro">
        <div>
          <span className="eyebrow">Services / Remote collaboration</span>
          <h1>Software shaped around the problem.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            AI and automation are current focus areas, not a limitation. I also
            build broader web products, APIs, admin systems, infrastructure, and
            the delivery path around them.
          </p>
          <Link href={`/${locale}/contact?intent=project`}>
            Start a project inquiry <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <section
        className="section services-catalog"
        aria-labelledby="catalog-title"
      >
        <div className="section-heading">
          <span className="eyebrow">Capability catalog</span>
          <div>
            <h2 id="catalog-title">
              From an early workflow to an operating product.
            </h2>
            <p>
              These capabilities combine differently depending on the system.
              They are not rigid menu items and do not carry public prices.
            </p>
          </div>
        </div>
        <ol>
          {services.map((service, index) => (
            <li id={service.slug} key={service.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <Link
                href={`/${locale}/contact?intent=${service.slug.includes("automation") ? "automation" : service.slug.includes("mvp") ? "mvp" : "project"}`}
              >
                Discuss this need <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="section engagement-section"
        aria-labelledby="engagement-title"
      >
        <div className="section-heading">
          <span className="eyebrow">Ways to work together</span>
          <div>
            <h2 id="engagement-title">
              A defined shape without a fake fixed price.
            </h2>
            <p>
              The first conversation identifies the smallest engagement that can
              create useful evidence.
            </p>
          </div>
        </div>
        <div className="engagement-grid">
          {engagements.map((engagement, index) => (
            <article key={engagement.slug}>
              <span className="engagement-number">0{index + 1}</span>
              <h3>{engagement.title}</h3>
              <p>{engagement.for}</p>
              <h4>Typical shape</h4>
              <ul>
                {engagement.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <Link
                className="button"
                href={`/${locale}/contact?intent=${engagement.slug === "automation-sprint" ? "automation" : engagement.slug === "saas-mvp-build" ? "mvp" : "product"}`}
              >
                Start this conversation
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section client-fit">
        <div>
          <span className="eyebrow">Client fit</span>
          <h2>
            Small enough to stay direct. Broad enough to solve the whole system.
          </h2>
        </div>
        <div>
          <p>
            I work with small and medium-sized businesses, startups, individual
            founders, and focused corporate teams in Türkiye and
            internationally. Collaboration is remote and follows the needs of
            the project rather than a country-specific price list.
          </p>
          <Link
            className="button button--signal"
            href={`/${locale}/contact?intent=project`}
          >
            Have a problem worth solving?
          </Link>
        </div>
      </section>
    </div>
  );
}
