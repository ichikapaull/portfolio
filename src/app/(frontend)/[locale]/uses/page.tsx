import type { Metadata } from "next";

import { getPublicUses } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/uses",
    title: "Kullandıklarım",
    description:
      "İlyas Dal'ın çalışma düzenindeki işletim sistemleri, editörler, geliştirme yığını ve yapay zekâ araçları.",
  });
}

const repositoryGroups = [
  {
    category: "hardware",
    title: "Donanım",
    note: "Belirli donanım modelleri paylaşılmadığı için bilinçli olarak yer almıyor.",
    items: [],
  },
  {
    category: "operating-systems",
    title: "İşletim sistemleri",
    note: "Linux öncelikli bir çalışma ortamı.",
    items: ["Arch Linux", "Linux infrastructure"],
  },
  {
    category: "editor",
    title: "Editör",
    note: "Farklı düzenleme mesafeleri için farklı araçlar.",
    items: ["VS Code", "Neovim / NVChad"],
  },
  {
    category: "terminal",
    title: "Terminal",
    note: "Shell ve terminal detayları henüz bekleniyor.",
    items: [],
  },
  {
    category: "development",
    title: "Geliştirme yığını",
    note: "Pratik bir full-stack ürün araç seti.",
    items: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    category: "ai-tools",
    title: "Yapay zekâ geliştirme araçları",
    note: "Daha geniş bir mühendislik sürecinin içinde kullanılır.",
    items: ["Codex"],
  },
  {
    category: "applications",
    title: "Günlük uygulamalar",
    note: "Doğrulanmış uygulama listesi henüz paylaşılmadı.",
    items: [],
  },
];

export default async function UsesPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  const managed = await getPublicUses(locale);
  const groups =
    managed === undefined
      ? repositoryGroups
      : repositoryGroups.map((group) => {
          const entries = managed.filter(
            (entry) => entry.category === group.category,
          );
          return {
            ...group,
            note: entries[0]?.description || group.note,
            items: entries.map((entry) => entry.label),
          };
        });
  return (
    <div className="page-shell uses-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Kullandıklarım / Çalışma düzeni</span>
          <h1>İşin önünden çekilen araçlar.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Faydalı bir çalışma düzeni teknoloji logosu koleksiyonu değildir. Bu
            sayfa bilinenleri adlandırır; donanım ve günlük araç detaylarını
            gerçek olana kadar boş bırakır.
          </p>
        </div>
      </header>
      <section
        className="section uses-grid"
        aria-label="Kategorilere göre araçlar"
      >
        {groups.map((group, index) => (
          <article key={group.title}>
            <span>0{index + 1}</span>
            <h2>{group.title}</h2>
            <p>{group.note}</p>
            {group.items.length > 0 ? (
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <div className="honest-empty">
                Detaylar bekleniyor — yer tutucu model eklenmedi.
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
