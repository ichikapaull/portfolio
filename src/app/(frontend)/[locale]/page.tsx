import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { CountUp } from "@/components/ui/CountUp";
import { siteConfig } from "@/config/site";
import { services as repositoryServices } from "@/content/services";
import {
  getPublicPosts,
  getPublicProjects,
  getPublicServices,
} from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    title: siteConfig.name,
    description: siteConfig.description,
  });
}

const expertise = [
  "Yapay zekâ destekli ürünler",
  "İş süreçleri otomasyonu",
  "Modern web uygulamaları",
  "SaaS geliştirme",
  "Backend ve API sistemleri",
  "Linux ve deployment",
];

const approach = [
  {
    label: "Problemi anla",
    title: "Önce doğru soruyu bulurum.",
    text: "Kullanıcıyı, darboğazı ve gerçek başarı ölçütünü netleştiririm. Teknoloji seçimi bundan sonra gelir.",
  },
  {
    label: "Sistemi tasarla",
    title: "Bütünü çalışan parçalara ayırırım.",
    text: "Ürün akışını, arayüzü, veriyi, yetkileri ve altyapıyı aynı sistemin kararları olarak ele alırım.",
  },
  {
    label: "Ürünü çalıştır",
    title: "Fikir, yayına alınmış ürüne dönüşür.",
    text: "Geliştirme, test, deployment ve sonraki öğrenme döngüsü tek bir teslim sürecinin parçasıdır.",
  },
];

export default async function HomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isEnabledLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const [projects, posts, publicServices] = await Promise.all([
    getPublicProjects(locale),
    getPublicPosts(locale),
    getPublicServices(locale),
  ]);
  const mentora = projects.find((project) => project.slug === "mentora");
  const qrMenu = projects.find((project) => project.slug === "qr-menu-system");
  const selectedProjects = projects
    .filter((project) => project.featured && project.slug !== "mentora")
    .slice(0, 3);
  const serviceList =
    publicServices.services.length > 0
      ? publicServices.services
      : repositoryServices;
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
        name: `${siteConfig.name} — Portföy ve Yazılar`,
        inLanguage: locale,
        creator: { "@id": `${siteUrl}#ilyas` },
      },
    ],
  };

  return (
    <div className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <section className="home-hero page-shell" aria-labelledby="hero-title">
        <div className="home-hero__copy">
          <div className="availability">
            <span aria-hidden="true" />
            {siteConfig.availability}
          </div>
          <p className="hero-kicker">{siteConfig.title}</p>
          <h1 id="hero-title">
            Problemini anlar,
            <br />
            onu <em>çalışan bir ürüne</em>
            <br />
            dönüştürürüm.
          </h1>
          <p className="home-hero__specialization">
            Yapay zekâ ve otomasyondan modern web uygulamalarına, backend
            sistemlerinden deployment altyapısına kadar ürünün tamamını düşünen
            ve geliştiren bir teknik ortak.
          </p>
          <div className="button-row">
            <Link
              className="button button--signal"
              href={`/${locale}/projects`}
            >
              Seçili projeleri gör <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button--quiet" href={`/${locale}/contact`}>
              Bir problemi konuşalım
            </Link>
          </div>
          <div className="hero-proof" aria-label="Çalışma yaklaşımı">
            <span>Ürün düşüncesi</span>
            <span>Uçtan uca geliştirme</span>
            <span>Uzaktan iş birliği</span>
          </div>
        </div>

        <div className="portrait-stage" aria-label="İlyas Dal portresi">
          <span className="portrait-stage__orbit" aria-hidden="true" />
          <span className="portrait-stage__note portrait-stage__note--one">
            ürün
          </span>
          <span className="portrait-stage__note portrait-stage__note--two">
            kod
          </span>
          <span className="portrait-stage__note portrait-stage__note--three">
            sistem
          </span>
          <div className="portrait-stage__frame">
            <Image
              src="/images/ilyas-dal-portre.png"
              alt="İlyas Dal"
              fill
              priority
              sizes="(max-width: 760px) 84vw, 42vw"
            />
          </div>
          <div className="portrait-stage__caption">
            <strong>İlyas Dal</strong>
            <span>Geliştirici · Girişimci · Ürün geliştirici</span>
          </div>
        </div>
        <a className="scroll-cue" href="#yaklasim">
          Aşağı kaydır <span aria-hidden="true">↓</span>
        </a>
      </section>

      <div className="expertise-ticker" aria-label="Uzmanlık alanları">
        <div>
          {[...expertise, ...expertise].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item} <i aria-hidden="true">✦</i>
            </span>
          ))}
        </div>
      </div>

      <section id="yaklasim" className="approach-section page-shell section">
        <div className="approach-intro">
          <span className="eyebrow">Problemden ürüne</span>
          <h2>
            Teknolojiden önce, <em>neyi neden</em> yaptığımızı çözerim.
          </h2>
          <p>
            İyi yazılım yalnızca çalışan kod değildir. Doğru problemi ele alan,
            anlaşılır, sürdürülebilir ve gerçek hayatta kullanılabilen bir
            bütündür.
          </p>
        </div>
        <ol className="approach-steps">
          {approach.map((item, index) => (
            <li key={item.label}>
              <span>0{index + 1}</span>
              <div>
                <small>{item.label}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {mentora && (
        <section className="flagship-section section">
          <div className="page-shell">
            <div className="flagship-heading">
              <span className="eyebrow eyebrow--light">Öne çıkan ürün</span>
              <span className="status-pill status-pill--light">
                {mentora.stageLabel}
              </span>
            </div>
            <div className="flagship-grid">
              <div className="flagship-title">
                <span className="flagship-index">01</span>
                <h2>{mentora.title}</h2>
                <p>{mentora.summary}</p>
              </div>
              <div className="flagship-story">
                <p>
                  Mentora, yapay zekâyı gösterişli bir eklenti olarak değil;
                  öğrenci, öğretmen ve kurumun gerçek iş akışlarını birbirine
                  bağlayan bir ürün bileşeni olarak ele alıyor.
                </p>
                <Link href={`/${locale}/projects/mentora`}>
                  Mentora vaka çalışmasını incele{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="flagship-system" aria-hidden="true">
                <div>
                  <span>Öğrenci</span>
                  <i />
                </div>
                <div>
                  <span>Öğretmen</span>
                  <i />
                </div>
                <strong>MENTORA</strong>
                <div>
                  <i />
                  <span>Kurum</span>
                </div>
                <div>
                  <i />
                  <span>Yapay zekâ</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section
        className="work-section page-shell section"
        aria-labelledby="work-title"
      >
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Seçili işler</span>
            <h2 id="work-title">
              Farklı problemler.
              <br />
              Farklı sistemler.
            </h2>
          </div>
          <div>
            <p>
              Her proje; ekran görüntülerinden önce problem, karar ve sonuç
              üzerinden anlatılır.
            </p>
            <Link className="text-link" href={`/${locale}/projects`}>
              Tüm proje arşivi <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="project-list">
          {selectedProjects.map((project, index) => (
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
            <div className="proof-strip__number">
              <CountUp value={Number(qrMenu.evidence[0].value)} />
              <small>restoran</small>
            </div>
            <p>
              QR menü sistemi 84 restoranda kullanıldı. Bu, portföyde yer alan
              tek doğrulanmış ürün metriğidir.
            </p>
            <Link href={`/${locale}/projects/qr-menu-system`}>
              Projeyi incele <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </section>

      <section className="capabilities-section section">
        <div className="page-shell capabilities-grid">
          <div className="capabilities-copy">
            <span className="eyebrow eyebrow--light">Çalışma alanım</span>
            <h2>Ürünü yalnızca bir ekran olarak görmem.</h2>
            <p>
              İhtiyaca göre frontend’den API’ye, veri modelinden Linux sunucuya
              kadar ürünün bütün katmanlarında çalışırım.
            </p>
            <Link
              className="button button--inverse"
              href={`/${locale}/services`}
            >
              Hizmetleri incele
            </Link>
          </div>
          <div className="capability-orbit" aria-label="Uzmanlık alanları">
            <strong>ÜRÜN</strong>
            {expertise.map((item, index) => (
              <span key={item} style={{ "--i": index } as React.CSSProperties}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        className="services-preview page-shell section"
        aria-labelledby="services-title"
      >
        <div className="section-heading section-heading--editorial">
          <div>
            <span className="eyebrow">Birlikte çalışma</span>
            <h2 id="services-title">
              İhtiyacın kadar geniş,
              <br />
              gerektiği kadar sade.
            </h2>
          </div>
          <p>
            Tek bir otomasyondan kapsamlı bir SaaS ürününe kadar; işi problemine
            uygun bir çerçevede kurarız.
          </p>
        </div>
        <div className="service-lines">
          {serviceList.slice(0, 6).map((service, index) => (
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
      </section>

      <section
        className="writing-preview page-shell section"
        aria-labelledby="writing-title"
      >
        <div className="writing-preview__intro">
          <span className="eyebrow">Notlar ve düşünceler</span>
          <h2 id="writing-title">
            İşin arkasındaki
            <br />
            <em>düşünce.</em>
          </h2>
          <p>
            Ürün geliştirme, yazılım, altyapı, yapay zekâ ve girişimcilik
            üzerine sahadan notlar.
          </p>
          <Link className="text-link" href={`/${locale}/writing`}>
            Tüm yazıları oku <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="writing-preview__list">
          {posts.slice(0, 3).map((post, index) => (
            <article key={post.slug}>
              <span>0{index + 1}</span>
              <div>
                <small>
                  {post.contentType} · {post.readingMinutes} dk
                </small>
                <h3>
                  <Link href={`/${locale}/writing/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))}
          {posts.length === 0 && (
            <div className="empty-state">
              <h3>Yayın hazırlığı sürüyor.</h3>
              <p>Türkçe olarak yayına hazır bir yazı henüz bulunmuyor.</p>
            </div>
          )}
        </div>
      </section>

      <section className="home-cta">
        <div className="page-shell">
          <span className="eyebrow eyebrow--light">
            Aklında bir fikir mi var?
          </span>
          <h2>
            Birlikte çalışan
            <br />
            <em>bir şeye</em> dönüştürelim.
          </h2>
          <Link className="button button--paper" href={`/${locale}/contact`}>
            Projeni anlat <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
