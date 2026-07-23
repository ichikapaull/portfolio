import type { Metadata } from "next";

import { getPublicUses } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/uses",
    title: "Uses",
    description:
      "The operating systems, editors, development stack, AI tools, and daily software currently known in Ilyas Dal’s working setup.",
  });
}

const repositoryGroups = [
  {
    category: "hardware",
    title: "Hardware",
    note: "Specific hardware models have not been supplied and are intentionally omitted.",
    items: [],
  },
  {
    category: "operating-systems",
    title: "Operating systems",
    note: "A Linux-first working environment.",
    items: ["Arch Linux", "Linux infrastructure"],
  },
  {
    category: "editor",
    title: "Editor",
    note: "Different tools for different editing distances.",
    items: ["VS Code", "Neovim / NVChad"],
  },
  {
    category: "terminal",
    title: "Terminal",
    note: "Exact shell and terminal details are still pending.",
    items: [],
  },
  {
    category: "development",
    title: "Development stack",
    note: "A practical full-stack product toolkit.",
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
    title: "AI development tools",
    note: "Used inside a broader engineering process.",
    items: ["Codex"],
  },
  {
    category: "applications",
    title: "Daily applications",
    note: "A verified application list has not been supplied yet.",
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
          <span className="eyebrow">Uses / Working setup</span>
          <h1>Tools that help the work disappear.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            A useful setup is not a technology-logo collection. This page names
            what is known and leaves hardware or daily-tool specifics empty
            until they are real.
          </p>
        </div>
      </header>
      <section className="section uses-grid" aria-label="Tools by category">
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
                Details pending — no placeholder models added.
              </div>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
