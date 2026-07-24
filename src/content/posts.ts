import type { Post } from "@/types/content";

export const posts: Post[] = [
  {
    slug: "infrastructure-changes-how-you-build-products",
    title: "Altyapı, ürün geliştirirken sorduğun soruları değiştirir",
    excerpt:
      "Arayüzün altında ne olduğunu bilmek; özellikleri kapsamlandırma, riski teşhis etme ve bir ürünün neyi güvenle vaat edebileceğine karar verme biçimini değiştirir.",
    contentType: "Deneme",
    category: "DevOps ve Altyapı",
    tags: ["Altyapı", "Ürün Geliştirme", "Yazılım Mühendisliği"],
    readingMinutes: 6,
    status: "seed",
    statusLabel: "Editoryal taslak",
    blocks: [
      {
        type: "paragraph",
        text: "Bir ürün yüzeyde basit görünürken altında şaşırtıcı derecede karmaşık bir zincire bağlı olabilir: tarayıcılar, ağlar, uygulama kodu, kuyruklar, veritabanları, depolama, üçüncü taraf servisler, konteynerler ve bunları ayakta tutan makineler. Altyapıyı öğrenmek her geliştiricinin tam zamanlı sistem yöneticisi olması gerektiği anlamına gelmez. Bir özellik olaya dönüşmeden önce daha iyi sorular sormaya yetecek kadarını anlamak demektir.",
      },
      {
        type: "paragraph",
        text: "Bu bakış, geliştirme biçimimi değiştirdi. Bir form artık yalnızca alanlar ve başarı mesajı değildir; aynı zamanda bir güven sınırı, veri saklama kararı, kötüye kullanım yüzeyi, dış teslim bağımlılığı ve operasyon vaadidir. Yüklenen bir görsel yalnızca component prop'u değildir; kodlama maliyeti, boyutları, metadatası, depolama ömrü, cache davranışı ve yedekleme hikâyesi vardır.",
      },
      {
        type: "heading",
        id: "ozelliklerin-isletim-maliyeti-vardir",
        text: "Özelliklerin işletim maliyeti vardır",
      },
      {
        type: "paragraph",
        text: "Ürün işi çoğu zaman zararsız görünen bir cümleyle başlar: “Dosya ekleyebilsinler”, “en güncel veriyi göster” veya “bunu otomatik yayınla.” Altyapı bilgisi gizli fiilleri görünür kılar. Dosya nerede tutuluyor? Kim geri alabiliyor? Boyut sınırı belleğe alındıktan sonra kontrol edilirse ne olur? Veritabanı erişilemezken kullanıcı ne görür?",
      },
      {
        type: "callout",
        title: "Faydalı bir kural",
        text: "Bir özellik yalnızca mutlu yol çalıştığında değil; sınırları, hata davranışı, sahibi ve kurtarma yolu anlaşılır olduğunda tamamlanır.",
      },
      {
        type: "heading",
        id: "guvenilirlik-urun-tasarimidir",
        text: "Güvenilirlik ürün tasarımıdır",
      },
      {
        type: "paragraph",
        text: "İnsanlar altyapı kararlarını ürün davranışı olarak deneyimler. Veritabanı havuzunu bekleme, cache hatasını eski bilgi, büyük client bundle'ını tereddüt ve başarısız üçüncü taraf script'ini bozuk sayfa olarak yaşarlar. Ürün ile operasyon arasındaki sınır çoğunlukla organizasyon kolaylığıdır; kullanıcı tek bir sistem alır.",
      },
      {
        type: "quote",
        text: "Kullanıcı hangi katmanın bozulduğuyla değil, sistemin sözünü tutup tutmadığıyla ilgilenir.",
      },
      {
        type: "heading",
        id: "sinirlar-degisimi-ucuzlatir",
        text: "Sınırlar değişimi ucuzlatır",
      },
      {
        type: "paragraph",
        text: "İyi altyapı bir platform yığını değil, sorumlulukları net sınırlar bütünüdür. Herkese açık içerik sorgusu tek bir boolean değişti diye preview sorgusuna dönüşmemeli. Yorum endpoint'i yöneticinin düzenleyebildiği alanları kabul etmemeli. Bir model sağlayıcısı öğrenme alanının sahibi olmamalı.",
      },
      {
        type: "code",
        language: "typescript",
        filename: "public-content.ts",
        code: "const publicQuery = {\n  overrideAccess: false,\n  draft: false,\n  fallbackLocale: false,\n  depth: 1,\n} as const",
      },
      {
        type: "paragraph",
        text: "Bu küçük ve sıkıcı sınır, geniş bir soyutlamadan daha fazla mimari değer taşıyabilir. Yayın durumunu, dil hazırlığını, alan seçimini ve sorgu limitlerini tek yerde uygular. Sayfalar, arama, sitemap, metadata ve yapılandırılmış veri de kamusal doğruluğun aynı tanımını paylaşır.",
      },
      {
        type: "mermaid",
        title: "İstekten faydalı yanıta",
        description:
          "Bir istek içerik depolamaya ulaşmadan önce doğrulamadan ve açık bir kamusal veri sınırından geçer.",
        source:
          "flowchart LR\n  A[İstek] --> B[Bağlamı doğrula]\n  B --> C[Kamusal veri sınırı]\n  C --> D[(İçerik deposu)]\n  D --> E[Sınırlı yanıt]",
      },
      {
        type: "heading",
        id: "asiri-muhendislik-olmadan-sistem-dusuncesi",
        text: "Aşırı mühendislik olmadan sistem düşüncesi",
      },
      {
        type: "paragraph",
        text: "Her gizli bağımlılığı görmeye başlayınca gelecekteki tüm ölçeği ilk günden çözmek cazip gelir. Amaç bu değil. Sistem düşüncesi ürünü ağırlaştırmamalı; küçültmeli ve netleştirmeli. Faydalı soru “En sofistike mimari nasıl görünürdü?” değil, “Bu sözü dürüstçe tutan en küçük mimari ne ve ne zaman değişmesi gerektiğini hangi kanıt söyler?” sorusudur.",
      },
    ],
  },
  {
    slug: "building-mentora-before-the-first-school",
    title: "Mentora'yı geliştirmek: ilk okuldan önceki ürün kararları",
    excerpt:
      "İlk faydalı soruların neden model yeteneği değil; okul iş akışları, sorumluluk ve sınırlar hakkında olduğu üzerine.",
    contentType: "Geliştirme Günlüğü",
    category: "Ürün Geliştirme",
    tags: ["Mentora", "Ürün Geliştirme", "Yapay zekâ"],
    readingMinutes: 7,
    status: "draft",
    statusLabel: "Taslak",
    blocks: [],
  },
  {
    slug: "where-ai-automation-creates-real-value",
    title:
      "Yapay zekâ otomasyonu küçük işletmeler için nerede gerçek değer üretir?",
    excerpt:
      "Yapay zekâyı her akışa zorlamadan değiştirilmeye değer tekrarlı işleri bulmak için pratik bir bakış.",
    contentType: "Makale",
    category: "Otomasyon",
    tags: ["Yapay zekâ", "Otomasyon", "Küçük İşletmeler"],
    readingMinutes: 6,
    status: "draft",
    statusLabel: "Taslak",
    blocks: [],
  },
  {
    slug: "what-side-projects-actually-teach",
    title: "Yan projeler gerçekte ne öğretir?",
    excerpt:
      "Bir framework eğitiminde görünmeyen ürün, sistem ve muhakeme dersleri.",
    contentType: "Deneme",
    category: "Girişimcilik",
    tags: ["Yan Projeler", "Öğrenme", "Ürünler"],
    readingMinutes: 5,
    status: "draft",
    statusLabel: "Taslak",
    blocks: [],
  },
  {
    slug: "a-practical-approach-to-shipping-an-mvp",
    title: "Bir MVP'yi yayına almak için pratik yaklaşım",
    excerpt:
      "Bir ürünü kullan-at hale getirmeden en küçük faydalı öğrenme döngüsüne indirmek.",
    contentType: "Rehber",
    category: "Ürün Geliştirme",
    tags: ["MVP", "Ürün Geliştirme"],
    readingMinutes: 8,
    status: "draft",
    statusLabel: "Taslak",
    blocks: [],
  },
];

export const visiblePosts = posts.filter((post) => post.status !== "draft");
export const draftPosts = posts.filter((post) => post.status === "draft");

export function getVisiblePost(slug: string) {
  return visiblePosts.find((post) => post.slug === slug);
}
