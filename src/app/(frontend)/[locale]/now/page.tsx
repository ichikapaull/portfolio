import type { Metadata } from "next";
import Link from "next/link";

import { getPublicNow } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/now",
    title: "Now",
    description:
      "What Ilyas Dal is building, learning, reading, and available for now—maintained manually without location tracking.",
    noIndex: true,
  });
}

export default async function NowPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const update = await getPublicNow(locale);
  const entries = [
    {
      title: "Building",
      text:
        update?.building ??
        "Mentora, this portfolio and publication, and selected software work through StackON.",
    },
    {
      title: "Learning",
      text:
        update?.learning || "Current learning notes have not been supplied.",
    },
    {
      title: "Reading",
      text: update?.reading || "No current reading list has been supplied.",
    },
    {
      title: "Current city",
      text:
        update?.city ||
        "Not supplied. Location is always entered manually and never inferred.",
    },
  ];
  return (
    <div className="page-shell now-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Now / Manually maintained</span>
          <h1>A current working note.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            This page never uses geolocation. Location and dates appear only
            when Ilyas enters them manually.
          </p>
          <p>
            <strong>Last updated:</strong>{" "}
            {update
              ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
                  new Date(update.updatedAt),
                )
              : "date not supplied yet"}
          </p>
        </div>
      </header>
      <section className="section now-grid">
        {entries.map((entry, index) => (
          <article key={entry.title}>
            <span>0{index + 1}</span>
            <h2>{entry.title}</h2>
            <p>{entry.text}</p>
          </article>
        ))}
        <article>
          <span>05</span>
          <h2>Availability</h2>
          <p>
            Available for selected freelance projects and relevant remote
            opportunities.
          </p>
          <Link href={`/${locale}/contact`}>Start a conversation</Link>
        </article>
      </section>
    </div>
  );
}
