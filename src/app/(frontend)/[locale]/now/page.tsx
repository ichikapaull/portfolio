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
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/now",
    title: "Şimdi",
    description:
      "İlyas Dal'ın şu anda geliştirdikleri, öğrendikleri, okudukları ve müsaitlik durumu; konum takibi olmadan manuel olarak güncellenir.",
    noIndex: true,
  });
}

export default async function NowPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const update = await getPublicNow(locale);
  const entries = [
    {
      title: "Geliştiriyorum",
      text:
        update?.building ??
        "Mentora, bu portföy ve yayın sistemi, ayrıca StackON üzerinden seçili yazılım işleri.",
    },
    {
      title: "Öğreniyorum",
      text: update?.learning || "Güncel öğrenme notları henüz paylaşılmadı.",
    },
    {
      title: "Okuyorum",
      text: update?.reading || "Güncel okuma listesi henüz paylaşılmadı.",
    },
    {
      title: "Şu anki şehir",
      text:
        update?.city ||
        "Paylaşılmadı. Konum her zaman manuel girilir ve asla tahmin edilmez.",
    },
  ];
  return (
    <div className="page-shell now-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Şimdi / Manuel güncelleme</span>
          <h1>Güncel bir çalışma notu.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Bu sayfa asla coğrafi konum kullanmaz. Konum ve tarihler yalnızca
            İlyas manuel olarak girdiğinde görünür.
          </p>
          <p>
            <strong>Son güncelleme:</strong>{" "}
            {update
              ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(
                  new Date(update.updatedAt),
                )
              : "tarih henüz paylaşılmadı"}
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
          <h2>Müsaitlik</h2>
          <p>
            Seçili freelance projeler ve uygun uzaktan çalışma fırsatları için
            müsait.
          </p>
          <Link href={`/${locale}/contact`}>Bir konuşma başlat</Link>
        </article>
      </section>
    </div>
  );
}
