import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";

export function getSiteUrl() {
  const fallback = "http://localhost:3000";
  const raw = process.env.SITE_URL ?? fallback;
  try {
    const url = new URL(raw);
    url.pathname = "";
    url.search = "";
    url.hash = "";
    return url;
  } catch {
    return new URL(fallback);
  }
}

type MetadataInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  noIndex?: boolean;
  type?: "website" | "article";
};

export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  noIndex = false,
  type = "website",
}: MetadataInput): Metadata {
  const pathname = `/${locale}${path}`;
  const canonical = new URL(pathname, getSiteUrl()).toString();
  const fullTitle =
    title === siteConfig.name
      ? `${siteConfig.name} — ${siteConfig.title}`
      : `${title} — ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type,
      title: fullTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      images: [
        {
          url: new URL(`/${locale}/opengraph-image`, getSiteUrl()).toString(),
          width: 1200,
          height: 630,
          alt: `${title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

export function safeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
