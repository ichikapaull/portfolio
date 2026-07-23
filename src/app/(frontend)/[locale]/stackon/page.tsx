import type { Metadata } from "next";
import Link from "next/link";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/stackon",
    title: "StackON",
    description:
      "StackON is the software company founded and operated by Ilyas Dal for product development and selected international client work.",
  });
}

export default async function StackonPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "StackON",
    url: new URL(`/${locale}/stackon`, getSiteUrl()).toString(),
    description: "The software company founded and operated by Ilyas Dal.",
    about: {
      "@type": "Organization",
      name: "StackON",
      founder: { "@type": "Person", name: "Ilyas Dal" },
    },
  };
  return (
    <div className="stackon-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <div className="page-shell">
        <header className="stackon-hero">
          <div>
            <span className="eyebrow">Company / Directly operated</span>
            <h1>
              Stack<span>ON</span>
            </h1>
          </div>
          <div>
            <p>
              StackON is the software company I founded and operate for product
              development and selected client work.
            </p>
            <small>
              No large team, client list, revenue, or company history is implied
              here.
            </small>
          </div>
        </header>
        <section className="section stackon-statement">
          <div>
            <span className="eyebrow">What it does</span>
            <h2>A company surface for serious software work.</h2>
          </div>
          <div>
            <p>
              StackON supports international freelance and product-development
              work across custom web applications, SaaS MVPs, automation, AI
              integrations, backend systems, infrastructure, and deployment.
            </p>
            <p>
              It remains directly connected to my personal practice. The company
              name provides continuity and a context for delivery; it does not
              put distance between a client and the person thinking through the
              system.
            </p>
          </div>
        </section>
        <section className="section stackon-links">
          <article>
            <span>01</span>
            <h2>Product work</h2>
            <p>
              Mentora and the broader project archive show the kinds of systems
              I am interested in building.
            </p>
            <Link href={`/${locale}/projects`}>Explore selected work</Link>
          </article>
          <article>
            <span>02</span>
            <h2>Client work</h2>
            <p>
              Focused automation, MVPs, and custom product partnerships provide
              a practical way to work together.
            </p>
            <Link href={`/${locale}/services`}>See the engagement models</Link>
          </article>
          <article>
            <span>03</span>
            <h2>Start direct</h2>
            <p>Email remains the fastest and clearest way to begin.</p>
            <Link href={`/${locale}/contact`}>Tell me about the problem</Link>
          </article>
        </section>
      </div>
    </div>
  );
}
