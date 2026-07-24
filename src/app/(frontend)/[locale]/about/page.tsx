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
    path: "/about",
    title: "Hakkımda",
    description:
      "İlyas Dal'ın yazılım, yapay zekâ, otomasyon, web uygulamaları, Linux, altyapı ve girişimcilik ekseninde ürün problemlerine yaklaşımı.",
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  return (
    <div className="page-shell about-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Hakkımda / Nasıl çalışırım</span>
          <h1>Sınırları aşan problemleri severim.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Zor bir problem ile insanların gerçekten kullanabildiği yazılım
            arasındaki mesafeyle ilgilenen ürün odaklı bir full-stack
            geliştiriciyim.
          </p>
          <Link href={`/${locale}/projects`}>
            Projeleri gör <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <section className="section about-story">
        <div>
          <span className="eyebrow">Bakış açım</span>
          <h2>Teknolojinin farklı katmanları aynı ürünün parçalarıdır.</h2>
        </div>
        <div className="prose">
          <p>
            Web geliştirme, yazılım ürünleri, Linux sistemleri, otomasyon,
            altyapı, yapay zekâ destekli uygulamalar ve SaaS üzerinde çalışmak;
            sorunlara tek bir katmandan bakmamayı öğretti.
          </p>
          <p>
            Bu alanlar arasında hareket etmek sorduğum soruları değiştirdi. Bir
            arayüz veri modelini, bir iş akışı otomasyon sınırını, bir model
            entegrasyonu güven ve maliyet sınırını düşündürür. Deployment kararı
            ise ürünün güvenle ne vaat edebileceğini değiştirir.
          </p>
        </div>
      </section>
      <section className="section belief-grid" aria-labelledby="beliefs-title">
        <div className="section-heading">
          <span className="eyebrow">Çalışma ilkeleri</span>
          <div>
            <h2 id="beliefs-title">Ürün, sistemin tamamıdır.</h2>
            <p>Uygulama karmaşıklaştığında bu ilkeler işi anlaşılır tutar.</p>
          </div>
        </div>
        <div className="beliefs">
          <article>
            <span>01</span>
            <h3>Operasyonel problemle başla.</h3>
            <p>
              Heyecan verici teknoloji; kullanıcı, kısıt, sorumlu ve faydalı
              sonuç netleştikten sonra anlam kazanır.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Mimariyi okunabilir tut.</h3>
            <p>
              Sürdürülebilir bir sınır, kimsenin güvenle değiştiremediği
              etkileyici bir soyutlamadan daha değerlidir.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Hatayı tasarımın parçası yap.</h3>
            <p>
              Erişilebilirlik, kurtarma, moderasyon, gizlilik ve fallback
              davranışları ürün kararlarıdır.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Yapay zekâyı yerini hak ettiği yerde kullan.</h3>
            <p>
              Zekâ gerçek bir kararı veya akışı iyileştirmeli; dekoratif ürün
              diline dönüşmemeli.
            </p>
          </article>
        </div>
      </section>
      <section className="section path-section">
        <div>
          <span className="eyebrow">Ürün geliştirme</span>
          <h2>Geliştirici ve girişimci birbirine bağlı roller.</h2>
        </div>
        <div className="prose">
          <p>
            Mentora geliştirmekte olduğum öne çıkan ürün: okullar, öğrenciler,
            öğretmenler ve yöneticiler için yapay zekâ destekli bir platform.
            StackON ise ürün geliştirme ve seçili müşteri işleri etrafında
            kurduğum ve yönettiğim yazılım şirketi.
          </p>
          <p>
            Uzaktan çalışıyorum. İşin merkezi konum değil; faydalı sistemler,
            açık iletişim ve teslim edilen ürün.
          </p>
          <div className="button-row">
            <Link className="button" href={`/${locale}/projects/mentora`}>
              Mentora’yı incele
            </Link>
            <Link className="button" href={`/${locale}/stackon`}>
              StackON’u tanı
            </Link>
            <Link className="button button--signal" href={`/${locale}/contact`}>
              Bir konuşma başlat
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
