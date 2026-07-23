import type { Metadata } from "next";

import { ContactForm } from "@/features/contact/ContactForm";
import { CalendlyPanel } from "@/features/contact/CalendlyPanel";
import { getPublicChrome } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/contact",
    title: "Start a project",
    description:
      "Tell Ilyas Dal about a software, AI, automation, web product, or digital systems problem worth solving.",
  });
}

export default async function ContactPage({ searchParams, params }: Props) {
  const query = await searchParams;
  const { locale } = (await params) as { locale: Locale };
  const chrome = await getPublicChrome(locale);
  const rawIntent = Array.isArray(query.intent)
    ? query.intent[0]
    : query.intent;
  const intentMap: Record<string, string> = {
    project: "other",
    automation: "automation",
    mvp: "mvp",
    product: "product",
    hiring: "hiring",
  };
  return (
    <div className="page-shell contact-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Contact / Selected projects</span>
          <h1>Tell me what is not working yet.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            A useful first message does not need a perfect brief. Explain the
            problem, who it affects, and what a better result might look like.
          </p>
          <a href={`mailto:${chrome.email}`}>{chrome.email}</a>
          <p>I aim to reply within 24 hours.</p>
        </div>
      </header>
      <section
        className="section contact-layout"
        aria-labelledby="inquiry-title"
      >
        <div>
          <span className="eyebrow">Project inquiry</span>
          <h2 id="inquiry-title">Start with the essentials.</h2>
          <p>
            The form gets out of the way quickly. Optional context stays
            optional, and your submission is not stored by this website.
          </p>
        </div>
        <ContactForm
          initialIntent={rawIntent ? (intentMap[rawIntent] ?? "") : ""}
        />
      </section>
      <section
        className="section calendar-section"
        aria-labelledby="calendar-title"
      >
        <div>
          <span className="eyebrow">Scheduling / Optional</span>
          <h2 id="calendar-title">Prefer to choose a time?</h2>
          <p>
            The scheduling interface stays outside the critical path and does
            not load until you ask for it.
          </p>
        </div>
        <CalendlyPanel
          url={process.env.NEXT_PUBLIC_CALENDLY_URL || chrome.calendlyUrl}
        />
      </section>
    </div>
  );
}
