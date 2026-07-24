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
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/services",
    title: "Hizmetler",
    description:
      "İlyas Dal'dan yapay zekâ, otomasyon, SaaS MVP, özel web uygulaması, backend, modernizasyon, DevOps, deployment ve teknik danışmanlık hizmetleri.",
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const { engagements, services } = await getPublicServices(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "İlyas Dal — Yazılım ürün hizmetleri",
    url: new URL(`/${locale}/services`, getSiteUrl()).toString(),
    provider: { "@type": "Person", name: "Ilyas Dal" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Yazılım hizmetleri",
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
          <span className="eyebrow">Hizmetler / Uzaktan iş birliği</span>
          <h1>Problemin etrafında şekillenen yazılım.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Yapay zekâ ve otomasyon güncel odak alanlarım; bir sınır değil. Web
            ürünleri, API’ler, yönetim sistemleri, altyapı ve bunların teslim
            sürecini de geliştiriyorum.
          </p>
          <Link href={`/${locale}/contact?intent=project`}>
            Projeni anlat <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <section
        className="section services-catalog"
        aria-labelledby="catalog-title"
      >
        <div className="section-heading">
          <span className="eyebrow">Yetkinlik alanları</span>
          <div>
            <h2 id="catalog-title">İlk iş akışından çalışan ürüne.</h2>
            <p>
              Bu yetkinlikler sisteme göre farklı biçimlerde birleşir. Sabit
              paketler değildir ve herkese açık fiyat taşımaz.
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
                Bu ihtiyacı konuşalım <span aria-hidden="true">↗</span>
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
          <span className="eyebrow">Birlikte çalışma biçimleri</span>
          <div>
            <h2 id="engagement-title">
              Yapay bir sabit fiyat olmadan net bir çerçeve.
            </h2>
            <p>
              İlk görüşme, faydalı kanıt üretebilecek en küçük iş birliği
              kapsamını belirler.
            </p>
          </div>
        </div>
        <div className="engagement-grid">
          {engagements.map((engagement, index) => (
            <article key={engagement.slug}>
              <span className="engagement-number">0{index + 1}</span>
              <h3>{engagement.title}</h3>
              <p>{engagement.for}</p>
              <h4>Tipik kapsam</h4>
              <ul>
                {engagement.outcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
              <Link
                className="button"
                href={`/${locale}/contact?intent=${engagement.slug === "automation-sprint" ? "automation" : engagement.slug === "saas-mvp-build" ? "mvp" : "product"}`}
              >
                Bu konuşmayı başlat
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section client-fit">
        <div>
          <span className="eyebrow">Uygun iş birlikleri</span>
          <h2>
            Doğrudan kalacak kadar küçük. Sistemin tamamını çözecek kadar geniş.
          </h2>
        </div>
        <div>
          <p>
            Türkiye’de ve uluslararası ölçekte KOBİ’ler, startup’lar, bireysel
            kurucular ve odaklı kurumsal ekiplerle çalışıyorum. İş birliği
            uzaktan yürür ve ülkeye özgü fiyat listesi yerine projenin
            ihtiyacına göre şekillenir.
          </p>
          <Link
            className="button button--signal"
            href={`/${locale}/contact?intent=project`}
          >
            Çözülmeye değer bir problemin mi var?
          </Link>
        </div>
      </section>
    </div>
  );
}
