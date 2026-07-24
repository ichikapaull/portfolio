import type { Metadata } from "next";
import Link from "next/link";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/resume",
    title: "Özgeçmiş",
    description:
      "Yapay zekâ, otomasyon, web ürünleri ve dijital sistemler alanında çalışan ürün odaklı full-stack geliştirici İlyas Dal'ın web özgeçmişi.",
  });
}

export default async function ResumePage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  return (
    <div className="page-shell resume-page">
      <header className="resume-header">
        <div>
          <span className="eyebrow">Web özgeçmiş / Yazdırılabilir</span>
          <h1>Ilyas Dal</h1>
          <p>Ürün Odaklı Full-Stack Geliştirici</p>
          <small>
            Yapay zekâ, otomasyon, web ürünleri ve dijital sistemler
          </small>
        </div>
        <div className="resume-downloads" aria-label="Özgeçmiş indirmeleri">
          <button className="button" type="button" disabled>
            İngilizce PDF — dosya eklenecek
          </button>
          <button className="button" type="button" disabled>
            Türkçe PDF — dosya eklenecek
          </button>
          <span className="button" role="note">
            Tarayıcının yazdır komutunu kullan
          </span>
        </div>
      </header>
      <div className="resume-grid">
        <aside>
          <section>
            <h2>Profil</h2>
            <p>
              Yapay zekâ destekli ürünlerden iş otomasyonuna, full-stack
              platformlardan altyapıya kadar gerçek problemler etrafında yazılım
              geliştiriyorum.
            </p>
          </section>
          <section>
            <h2>Temel çalışma alanı</h2>
            <ul>
              <li>Ürün düşüncesi ve UX</li>
              <li>React, Next.js ve TypeScript</li>
              <li>Node.js ve backend sistemleri</li>
              <li>PostgreSQL ve veri modelleme</li>
              <li>Yapay zekâ entegrasyonları ve otomasyon</li>
              <li>Linux, Docker, CI ve deployment</li>
            </ul>
          </section>
          <section>
            <h2>İletişim</h2>
            <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>
            <p>Seçili uzaktan projeler ve uygun roller için müsait.</p>
          </section>
        </aside>
        <div>
          <section>
            <h2>Seçili ürün çalışmaları</h2>
            <article>
              <h3>Mentora</h3>
              <span>
                Kurucu, ürün tasarımcısı ve full-stack geliştirici · Geliştirme
                aşamasında
              </span>
              <p>
                Öğrenci, öğretmen, okul ve yönetici iş akışları etrafında
                şekillenen yapay zekâ destekli eğitim platformu.
              </p>
            </article>
            <article>
              <h3>StackON</h3>
              <span>Kurucu ve geliştirici</span>
              <p>
                Ürün geliştirme ve seçili müşteri işleri için kurduğum ve
                yönettiğim yazılım şirketi.
              </p>
            </article>
            <article>
              <h3>QR Menu System</h3>
              <span>Ürün ve full-stack geliştirme</span>
              <p>84 restoranda kullanılan dijital menü sistemi.</p>
            </article>
            <Link href={`/${locale}/projects`}>Vaka çalışmalarını oku</Link>
          </section>
          <section>
            <h2>Çalışma biçimi</h2>
            <article>
              <h3>Ürün, uygulama ve altyapı</h3>
              <p>
                Linux, altyapı ve deployment bilgisi; uygulama güvenilirliği,
                güvenlik ve mimari kararlarını ürünün bir parçası olarak ele
                almamı sağlıyor.
              </p>
              <small>
                Doğrulanmamış tarih ve kurum bilgileri bilinçli olarak yer
                almıyor.
              </small>
            </article>
          </section>
          <section>
            <h2>Teknik bağlam</h2>
            <p>
              Web geliştirme, ürün tasarımı, Linux sistemleri, otomasyon,
              altyapı, SaaS ve yapay zekâ destekli uygulamalar arasında geniş
              bir geliştirme pratiği.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
