import type { Metadata } from "next";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/comment-policy",
    title: "Yorum ilkeleri",
    description:
      "İlyas Dal'ın yazılarındaki anonim yorumlar için moderasyon ve topluluk ilkeleri.",
  });
}

export default function CommentPolicyPage() {
  return (
    <div className="page-shell policy-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Topluluk / Yorum ilkeleri</span>
          <h1>Tartışmayı daha faydalı kıl.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Yorumlar hesap anlamında anonimdir: giriş ve e-posta adresi yoktur.
            Ancak moderasyonsuz değildir.
          </p>
        </div>
      </header>
      <article className="section policy-body prose">
        <h2>Ne katabilirsin?</h2>
        <p>
          Bağlam, soru, düzeltme, farklı yaklaşım veya düşünceli bir itiraz
          ekle. Aynı fikirde olman gerekmez; ancak yorum başka bir okuyucunun
          konuyu daha açık anlamasına yardım etmeli.
        </p>
        <h2>Form ne kabul eder?</h2>
        <p>
          Her gönderi bir görünen ad ve düz metin yorum ister. Görünen ad
          yalnızca o gönderiye aittir. Bağlantılar, HTML, script içeriği,
          işaretleme, kontrol karakterleri ve aşırı uzun yorumlar reddedilir.
        </p>
        <h2>Moderasyon</h2>
        <p>
          Her yorum beklemede başlar. İlyas yorumları Payload’da onaylayabilir,
          reddedebilir veya spam olarak işaretleyebilir. Yalnızca onaylanan
          yorumlar herkese açıktır. Gönderim yayın garantisi oluşturmaz ve
          moderasyon durumu herkese açık API’de gösterilmez.
        </p>
        <h2>Neler onaylanmaz?</h2>
        <ul>
          <li>Taciz, ayrımcılık, tehdit veya aşağılayıcı kişisel saldırılar</li>
          <li>
            Spam, tanıtım, tekrar eden gönderiler veya ilgisiz bağlantılar
          </li>
          <li>Başka bir kişiye ait özel bilgiler</li>
          <li>Kod, HTML veya güvensiz içerik ekleme girişimleri</li>
          <li>Başka kişi veya kurumları taklit eden yorumlar</li>
        </ul>
        <h2>Kaldırma ve sorular</h2>
        <p>
          Onaylanan yorumlar talep üzerine veya sonraki bağlam bu politikayı
          ihlal ettiğini gösterdiğinde kaldırılabilir. Görünen ad ve yazı
          başlığıyla e-posta gönder:{" "}
          <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a> with the .
        </p>
      </article>
    </div>
  );
}
