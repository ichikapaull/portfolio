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
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/writing",
    title: "Writing",
    description:
      "Essays, articles, tutorials, build logs, and notes by Ilyas Dal on products, software, AI, automation, infrastructure, and entrepreneurship.",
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
          <span className="eyebrow">Writing / Publication</span>
          <h1>Ideas tested against the work.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            Five-to-eight-minute pieces about building products, operating
            systems, applying AI carefully, and learning through software that
            has to work.
          </p>
          <p>
            <strong>Editorial status:</strong> one substantial seed demonstrates
            the reading system; draft topics remain clearly unpublished.
          </p>
        </div>
      </header>
      <section
        className="section writing-browser"
        aria-labelledby="browse-writing"
      >
        <div className="section-heading">
          <span className="eyebrow">Browse</span>
          <div>
            <h2 id="browse-writing">Find a useful thread.</h2>
            <p>Filters produce shareable URLs and combine across facets.</p>
          </div>
        </div>
        <form className="writing-filters" method="get" role="search">
          <label className="filter-search">
            <span>Search writing</span>
            <input
              name="q"
              type="search"
              defaultValue={filters.q}
              placeholder="Products, infrastructure, automation…"
            />
          </label>
          <details open>
            <summary>Filter options</summary>
            <div className="filter-grid">
              <label>
                <span>Category</span>
                <select name="category" defaultValue={filters.category}>
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Type</span>
                <select name="type" defaultValue={filters.type}>
                  <option value="">All types</option>
                  {types.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Tag</span>
                <select name="tag" defaultValue={filters.tag}>
                  <option value="">All tags</option>
                  {tags.map((tag) => (
                    <option key={tag}>{tag}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Year</span>
                <select name="year" defaultValue={filters.year}>
                  <option value="">All years</option>
                  {years.map((year) => (
                    <option key={year}>{year}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Reading time</span>
                <select name="read" defaultValue={filters.read}>
                  <option value="">Any length</option>
                  <option value="short">Up to 5 minutes</option>
                  <option value="standard">6–8 minutes</option>
                  <option value="deep">9+ minutes</option>
                </select>
              </label>
              <div className="filter-actions">
                <button className="button button--signal" type="submit">
                  Apply filters
                </button>
                {active && (
                  <Link className="button" href={`/${locale}/writing`}>
                    Reset
                  </Link>
                )}
              </div>
            </div>
          </details>
        </form>
        <p className="result-count" aria-live="polite">
          {results.length === 1 ? "1 piece" : `${results.length} pieces`} in the
          current view.
        </p>
        <div className="writing-results">
          {results.map((post) => (
            <article key={post.slug}>
              <div className="writing-results__meta">
                <span className="status-pill">{post.statusLabel}</span>
                <span>{post.contentType}</span>
                <span>{post.category}</span>
                <span>{post.readingMinutes} min</span>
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
              <h3>No piece matches that combination.</h3>
              <p>
                Try a broader phrase or clear one of the filters. The draft desk
                is intentionally not included in search results.
              </p>
              <Link className="button" href={`/${locale}/writing`}>
                Clear all filters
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
            <span className="eyebrow">Draft desk</span>
            <div>
              <h2 id="draft-title">In progress, not published.</h2>
              <p>
                These are real editorial directions, shown without pretending
                the articles are finished.
              </p>
            </div>
          </div>
          <div className="draft-list">
            {draftPosts.map((post) => (
              <article key={post.slug}>
                <span>{post.contentType}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <small>Draft — no publication date</small>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
