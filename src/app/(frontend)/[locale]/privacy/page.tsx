import type { Metadata } from "next";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/privacy",
    title: "Gizlilik",
    description:
      "İlyas Dal portföyünün analitik, iletişim talepleri, yorumlar, gömülü içerikler, takvim ve operasyonel verileri nasıl ele aldığı.",
  });
}

export default function PrivacyPage() {
  return (
    <div className="page-shell policy-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Politika / Açık dil</span>
          <h1>Belirsiz vaatler olmadan gizlilik.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Site daha az veri toplamak üzere tasarlandı. Bu sayfa uygulanan
            davranışı ve ilgili dış servisleri açıklar.
          </p>
          <p>
            Gizlilik iletişimi:{" "}
            <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>
          </p>
        </div>
      </header>
      <article className="section policy-body prose">
        <h2>İletişim talepleri</h2>
        <p>
          İletişim formu adını, e-posta adresini, proje türünü, mesajını ve
          isteğe bağlı bağlamı doğrular; ardından talebi İlyas’a e-posta ile
          gönderir. Bu site gönderiyi Payload, PostgreSQL, tarayıcı depolaması,
          analitik ya da tekrar deneme kuyruğuna yazmaz. Resend ve hedef posta
          kutusu teslim edilen mesajı zorunlu olarak işler ve saklayabilir.
          E-posta adresin gönderen kimliği değil, yanıt adresi olarak
          kullanılır.
        </p>
        <p>İlk sürümde herkese açık formdan dosya eki kabul edilmez.</p>
        <h2>Anonim yorumlar</h2>
        <p>
          Yorumlar bir görünen ad ve düz metin gövdesi ister. Moderasyon
          bekliyor durumunda saklanır, yalnızca onaydan sonra herkese açılır.
          Gönderi moderasyon beklerken kötüye kullanımı önlemeye yönelik ağ
          verisinin geri döndürülemez HMAC özeti saklanabilir; yorum
          onaylandığında bu özet temizlenir. Ham IP adresleri uygulama
          tarafından bilinçli olarak saklanmaz veya herkese açılmaz. Altyapı
          sağlayıcıları sıradan istek metadatasını erişim loglarında
          işleyebilir.
        </p>
        <h2>Bot koruması</h2>
        <p>
          Cloudflare Turnstile, korunan bir formla etkileşime başladığında
          yüklenir. Kısa ömürlü ve tek kullanımlık challenge token’ını sunucuda
          doğrular. Kullanılamıyorsa form sorunu açıklar ve doğrudan e-posta
          adresi görünür kalır.
        </p>
        <h2>Analitik</h2>
        <p>
          Self-hosted Umami analitiği isteğe bağlıdır. Yapılandırıldığında
          script sayfadan ve bir boşta bekleme süresinden sonra yüklenir, Do Not
          Track’i dikkate alır, sorgu parametreleri ile hash’leri hariç tutar ve
          toplu sayfa ya da izinli etkileşim olaylarını kaydeder. Form
          değerleri, yorum metni, arama terimleri, önizleme rotaları ve yönetici
          etkinliği olay özelliği olarak gönderilmez. Canlı Umami oturumu ve
          çerez davranışı yayından önce doğrulanmalıdır; bu sayfa sitenin hiç
          çerez kullanmadığını iddia etmez.
        </p>
        <h2>Calendly ve gömülü içerikler</h2>
        <p>
          Calendly ve desteklenen yayın gömmeleri sen açıkça istemeden
          yüklenmez. Üçüncü taraf bir yüzeyi açmak, sağlayıcının kendi
          politikası kapsamında normal bağlantı bilgilerini alması anlamına
          gelir.
        </p>
        <h2>İçerik ve medya</h2>
        <p>
          Payload üzerinden yüklenen editoryal medya kalıcı sunucu volume’ünde
          saklanır. Yönetilen içerik ve onaylanan yorumlar PostgreSQL’de
          tutulur. İçeriğin tutarlı biçimde geri yüklenebilmesi için yedekler
          veritabanı ile medya volume’ünü birlikte kapsar.
        </p>
        <h2>Sorular</h2>
        <p>
          Gizlilik sorusu veya kaldırma talebi için e-posta gönder:{" "}
          <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>.
        </p>
      </article>
    </div>
  );
}
