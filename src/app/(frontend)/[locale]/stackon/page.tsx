import type { Metadata } from "next";
import Link from "next/link";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/stackon",
    title: "StackON",
    description:
      "StackON, ürün geliştirme ve seçili uluslararası müşteri işleri için İlyas Dal tarafından kurulan ve yönetilen yazılım şirketidir.",
  });
}

export default async function StackonPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "StackON",
    url: new URL(`/${locale}/stackon`, getSiteUrl()).toString(),
    description: "İlyas Dal tarafından kurulan ve yönetilen yazılım şirketi.",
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
            <span className="eyebrow">Şirket / Doğrudan yönetim</span>
            <h1>
              Stack<span>ON</span>
            </h1>
          </div>
          <div>
            <p>
              StackON, ürün geliştirme ve seçili müşteri işleri için kurduğum ve
              yönettiğim yazılım şirketi.
            </p>
            <small>
              Burada büyük ekip, müşteri listesi, gelir veya şirket geçmişi
              iddiası bulunmuyor.
            </small>
          </div>
        </header>
        <section className="section stackon-statement">
          <div>
            <span className="eyebrow">Ne yapar?</span>
            <h2>Ciddi yazılım işleri için bir şirket yüzeyi.</h2>
          </div>
          <div>
            <p>
              StackON; özel web uygulamaları, SaaS MVP’leri, otomasyon, yapay
              zekâ entegrasyonları, backend sistemleri, altyapı ve deployment
              alanlarında uluslararası freelance ve ürün işlerini destekler.
            </p>
            <p>
              Kişisel çalışma pratiğimle doğrudan bağlantılı kalır. Şirket adı
              devamlılık ve teslim bağlamı sağlar; müşteriyle sistemi düşünen
              kişi arasına mesafe koymaz.
            </p>
          </div>
        </section>
        <section className="section stackon-links">
          <article>
            <span>01</span>
            <h2>Ürün çalışmaları</h2>
            <p>
              Mentora ve proje arşivi geliştirmek istediğim sistem türlerini
              gösterir.
            </p>
            <Link href={`/${locale}/projects`}>Seçili projeleri incele</Link>
          </article>
          <article>
            <span>02</span>
            <h2>Müşteri işleri</h2>
            <p>
              Odaklı otomasyonlar, MVP’ler ve özel ürün ortaklıkları birlikte
              çalışmanın pratik yollarını sunar.
            </p>
            <Link href={`/${locale}/services`}>Çalışma modellerini gör</Link>
          </article>
          <article>
            <span>03</span>
            <h2>Doğrudan başla</h2>
            <p>E-posta, başlamanın en hızlı ve net yolu.</p>
            <Link href={`/${locale}/contact`}>Problemi anlat</Link>
          </article>
        </section>
      </div>
    </div>
  );
}
