import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { draftPosts } from "@/content/posts";
import { getPublicPosts } from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale, Post } from "@/types/content";

type Search = Record<string, string | string[] | undefined>;
type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Search>;
};

export const dynamic = "force-dynamic";

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const query = await searchParams;
  const filtered = Object.values(query).some(Boolean);
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "tr",
    path: "/writing",
    title: "Yazılar",
    description:
      "İlyas Dal'dan ürün, yazılım, yapay zekâ, otomasyon, altyapı ve girişimcilik üzerine denemeler, makaleler ve geliştirme notları.",
    noIndex: filtered,
  });
}

function matches(post: Post, filters: Record<string, string>) {
  const haystack =
    `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.category} ${post.contentType}`.toLowerCase();
  if (filters.q && !haystack.includes(filters.q.toLowerCase())) return false;
  if (filters.category && post.category !== filters.category) return false;
  if (filters.type && post.contentType !== filters.type) return false;
  if (filters.tag && !post.tags.includes(filters.tag)) return false;
  if (filters.year && !post.publishedAt?.startsWith(`${filters.year}-`))
    return false;
  if (filters.read === "short" && post.readingMinutes > 5) return false;
  if (
    filters.read === "standard" &&
    (post.readingMinutes < 6 || post.readingMinutes > 8)
  )
    return false;
  if (filters.read === "deep" && post.readingMinutes < 9) return false;
  return true;
}

export default async function WritingPage({ params, searchParams }: Props) {
  const { locale } = (await params) as { locale: Locale };
  if (!isEnabledLocale(locale)) notFound();
  const query = await searchParams;
  const filters = {
    q: first(query.q),
    category: first(query.category),
    type: first(query.type),
    tag: first(query.tag),
    year: first(query.year),
    read: first(query.read),
  };
  const posts = await getPublicPosts(locale);
  const results = posts.filter((post) => matches(post, filters));
  const categories = [...new Set(posts.map((post) => post.category))];
  const types = [...new Set(posts.map((post) => post.contentType))];
  const tags = [...new Set(posts.flatMap((post) => post.tags))];
  const years = [
    ...new Set(
      posts.flatMap((post) =>
        post.publishedAt ? [post.publishedAt.slice(0, 4)] : [],
      ),
    ),
  ]
    .sort()
    .reverse();
  const active = Object.values(filters).some(Boolean);

  return (
    <div className="page-shell writing-index">
      <header className="page-intro">
        <div>
          <span className="eyebrow">Yazılar / Yayın</span>
          <h1>İşin içinde sınanan fikirler.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Ürün geliştirmek, sistem işletmek, yapay zekâyı dikkatle uygulamak
            ve gerçekten çalışması gereken yazılımdan öğrenmek üzerine yazılar.
          </p>
          <p>
            <strong>Editoryal durum:</strong> bir kapsamlı taslak okuma
            sistemini gösteriyor; diğer taslak konular açıkça yayından ayrı
            tutuluyor.
          </p>
        </div>
      </header>
      <section
        className="section writing-browser"
        aria-labelledby="browse-writing"
      >
        <div className="section-heading">
          <span className="eyebrow">Keşfet</span>
          <div>
            <h2 id="browse-writing">Faydalı bir iz bul.</h2>
            <p>Filtreler paylaşılabilir URL’ler üretir ve birlikte çalışır.</p>
          </div>
        </div>
        <form className="writing-filters" method="get" role="search">
          <label className="filter-search">
            <span>Yazılarda ara</span>
            <input
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder="Ürünler, altyapı, otomasyon…"
            />
          </label>
          <details open>
            <summary>Filtre seçenekleri</summary>
            <div className="filter-grid">
              <label>
                <span>Kategori</span>
                <select name="category" defaultValue={filters.category}>
                  <option value="">Tüm kategoriler</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Tür</span>
                <select name="type" defaultValue={filters.type}>
                  <option value="">Tüm türler</option>
                  {types.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Etiket</span>
                <select name="tag" defaultValue={filters.tag}>
                  <option value="">Tüm etiketler</option>
                  {tags.map((tag) => (
                    <option key={tag}>{tag}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Yıl</span>
                <select name="year" defaultValue={filters.year}>
                  <option value="">Tüm yıllar</option>
                  {years.map((year) => (
                    <option key={year}>{year}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Okuma süresi</span>
                <select name="read" defaultValue={filters.read}>
                  <option value="">Tüm uzunluklar</option>
                  <option value="short">5 dakikaya kadar</option>
                  <option value="standard">6–8 dakika</option>
                  <option value="deep">9+ dakika</option>
                </select>
              </label>
              <div className="filter-actions">
                <button className="button button--signal" type="submit">
                  Filtreleri uygula
                </button>
                {active && (
                  <Link className="button" href={`/${locale}/writing`}>
                    Sıfırla
                  </Link>
                )}
              </div>
            </div>
          </details>
        </form>
        <p className="result-count" aria-live="polite">
          Bu görünümde{" "}
          {results.length === 1 ? "1 yazı" : `${results.length} yazı`} var.
        </p>
        <div className="writing-results">
          {results.map((post) => (
            <article key={post.slug}>
              <div className="writing-results__meta">
                <span className="status-pill">{post.statusLabel}</span>
                <span>{post.contentType}</span>
                <span>{post.category}</span>
                <span>{post.readingMinutes} dk</span>
              </div>
              <h3>
                <Link
                  href={`/${locale}/writing/${post.slug}`}
                  data-umami-event="Writing article opened"
                  data-umami-event-title={post.title}
                >
                  {post.title}
                </Link>
              </h3>
              <p>{post.excerpt}</p>
              <ul>
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
          {results.length === 0 && (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span>
              <h3>Bu filtrelerle eşleşen yazı yok.</h3>
              <p>
                Daha geniş bir ifade dene veya filtrelerden birini temizle.
                Taslaklar arama sonuçlarına bilinçli olarak dahil edilmez.
              </p>
              <Link className="button" href={`/${locale}/writing`}>
                Tüm filtreleri temizle
              </Link>
            </div>
          )}
        </div>
      </section>
      {process.env.CONTENT_SOURCE !== "cms" && (
        <section
          className="section draft-section"
          aria-labelledby="draft-title"
        >
          <div className="section-heading">
            <span className="eyebrow">Taslak masası</span>
            <div>
              <h2 id="draft-title">Üzerinde çalışılıyor, yayında değil.</h2>
              <p>
                Bunlar gerçek editoryal yönler; yazılar tamamlanmış gibi
                davranmadan gösteriliyor.
              </p>
            </div>
          </div>
          <div className="draft-list">
            {draftPosts.map((post) => (
              <article key={post.slug}>
                <span>{post.contentType}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <small>Taslak — yayın tarihi yok</small>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
