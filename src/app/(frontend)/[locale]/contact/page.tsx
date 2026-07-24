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
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/contact",
    title: "Bir proje başlat",
    description:
      "İlyas Dal'a çözülmeye değer yazılım, yapay zekâ, otomasyon, web ürünü veya dijital sistem problemini anlat.",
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
          <span className="eyebrow">İletişim / Seçili projeler</span>
          <h1>Henüz neyin çalışmadığını anlat.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Faydalı bir ilk mesajın kusursuz bir brief olması gerekmez.
            Problemi, kimi etkilediğini ve daha iyi bir sonucun nasıl
            görüneceğini anlat.
          </p>
          <a href={`mailto:${chrome.email}`}>{chrome.email}</a>
          <p>24 saat içinde yanıt vermeyi hedefliyorum.</p>
        </div>
      </header>
      <section
        className="section contact-layout"
        aria-labelledby="inquiry-title"
      >
        <div>
          <span className="eyebrow">Proje talebi</span>
          <h2 id="inquiry-title">Önce temel noktalar.</h2>
          <p>
            Form yalnızca gerekli bilgileri ister. İsteğe bağlı alanlar öyle
            kalır ve gönderin bu sitenin veritabanında saklanmaz.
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
          <span className="eyebrow">Takvim / İsteğe bağlı</span>
          <h2 id="calendar-title">Bir zaman seçmek ister misin?</h2>
          <p>
            Takvim arayüzü kritik akışın dışında kalır ve sen istemeden
            yüklenmez.
          </p>
        </div>
        <CalendlyPanel
          url={process.env.NEXT_PUBLIC_CALENDLY_URL || chrome.calendlyUrl}
        />
      </section>
    </div>
  );
}
