import type { Engagement, Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "ai-saas",
    title: "Yapay zekâ destekli SaaS geliştirme",
    summary:
      "Gerçek bir iş akışı, açık sınırlar ve sürdürülebilir bir full-stack sistem etrafında kurulan yapay zekâ destekli ürünler.",
  },
  {
    slug: "automation",
    title: "İş süreçleri otomasyonu",
    summary:
      "Tekrarlanan operasyonlar, entegrasyonlar, iç araçlar ve manuel kalmaması gereken iş akışları için odaklı otomasyonlar.",
  },
  {
    slug: "ai-integrations",
    title: "Yapay zekâ entegrasyonları",
    summary:
      "Mevcut bir ürünü ya da karar sürecini gerçekten iyileştirdiği yerde, sağlayıcıdan bağımsız yapay zekâ yetenekleri.",
  },
  {
    slug: "custom-web",
    title: "Özel web uygulamaları",
    summary:
      "Frontend, backend, veri, kimlik, yönetim paneli ve deployment dahil ürün odaklı web yazılımları.",
  },
  {
    slug: "saas-mvp",
    title: "SaaS MVP geliştirme",
    summary:
      "Doğrulanmış bir fikri en küçük faydalı ürün döngüsüne indirip, kullan-at bir demo değil gerçek öğrenme için geliştirmek.",
  },
  {
    slug: "landing-pages",
    title: "Landing page geliştirme",
    summary:
      "Teklifi, kanıtı ve ziyaretçinin atması gereken adımı netleştiren hızlı pazarlama yüzeyleri.",
  },
  {
    slug: "admin-dashboards",
    title: "Yönetim panelleri ve dashboard'lar",
    summary:
      "Durumu, kararları ve sorumluluğu anlaşılır kılan operasyonel arayüzler.",
  },
  {
    slug: "api-backend",
    title: "API ve backend geliştirme",
    summary:
      "Tip güvenli servisler, veri modelleri, entegrasyonlar, arka plan işleri, erişim kontrolü ve gözlemlenebilirlik.",
  },
  {
    slug: "modernization",
    title: "Mevcut sistem modernizasyonu",
    summary:
      "Her zaman yeniden yazmak gerektiğini varsaymadan; bakım kolaylığı, performans, güvenlik ve kullanıcı deneyimini iyileştirme.",
  },
  {
    slug: "devops",
    title: "DevOps ve deployment",
    summary:
      "Konteyner tabanlı teslim, CI, Linux altyapısı, migration, yedekleme ve ürüne uygun işletim modeli.",
  },
  {
    slug: "consulting",
    title: "Teknik danışmanlık",
    summary:
      "Zor bir sistemi küçültmek ve netleştirmek isteyen ekipler için doğrudan teknik ve ürün muhakemesi.",
  },
];

export const engagements: Engagement[] = [
  {
    slug: "automation-sprint",
    title: "Otomasyon Sprint'i",
    for: "Sorumlusu ve operasyonel sınırı belli, odaklı bir iş akışı, entegrasyon veya verimlilik problemi için.",
    outcomes: [
      "İş akışı ve kısıt haritası",
      "Çalışan otomasyon veya entegrasyon",
      "Devir ve işletim notları",
    ],
  },
  {
    slug: "saas-mvp-build",
    title: "SaaS MVP Geliştirme",
    for: "Doğrulanmış bir problemi ve yazılımla test edilmeye değer bir ürün döngüsü olan kurucu veya küçük ekipler için.",
    outcomes: [
      "Kapsam ve ürün kararları",
      "Full-stack MVP uygulaması",
      "Deployment ve sonraki öğrenme planı",
    ],
  },
  {
    slug: "custom-product-partnership",
    title: "Özel Ürün Ortaklığı",
    for: "Sürekli ürün, uygulama ve altyapı çalışması gerektiren daha geniş ya da gelişmekte olan platformlar için.",
    outcomes: [
      "Ortak teknik yön",
      "İteratif ürün teslimi",
      "Sürdürülebilir sistem ve operasyon devamlılığı",
    ],
  },
];
