import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { getPublicProjects } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/projects",
    title: "Seçili projeler",
    description:
      "İlyas Dal'ın problem, karar, mimari ve dürüst sonuçlar üzerinden anlattığı ürünler, sistemler ve vaka çalışmaları.",
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  if (!isEnabledLocale(locale)) notFound();
  const projects = await getPublicProjects(locale);
  return (
    <div className="page-shell">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Projeler / Vaka çalışmaları</span>
          <h1>Problemler, kararlar ve aralarındaki sistemler.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Bu sayfa bir ekran görüntüsü duvarı değil. Her proje, neyin
            değişmesi gerektiğini, nasıl yaklaştığımı ve sonuç hakkında dürüstçe
            ne söylenebileceğini anlatır.
          </p>
          <a href={`/${locale}/contact?intent=project`}>
            Benzer bir problemi konuşalım <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <section className="section" aria-labelledby="project-list-title">
        <div className="section-heading">
          <span className="eyebrow">Seçili arşiv</span>
          <div>
            <h2 id="project-list-title">Ağırlık merkezi farklı sistemler.</h2>
            <p>
              Mentora öne çıkan üründür. Görseli, tarihi, bağlantısı ya da
              doğrulanmış metriği eksik projeler bunu açıkça belirtir.
            </p>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              index={index}
            />
          ))}
          {projects.length === 0 && (
            <div className="empty-state">
              <h3>Proje arşivi hazırlanıyor.</h3>
              <p>
                Türkçe olarak yayına hazır bir vaka çalışması henüz bulunmuyor.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
