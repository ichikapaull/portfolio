import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LazyCommentForm } from "@/features/comments/LazyCommentForm";
import { CodeSnippet } from "@/components/writing/CodeSnippet";
import { MermaidDiagram } from "@/components/writing/MermaidDiagram";
import { ReadingTools } from "@/components/writing/ReadingTools";
import { SafeEmbed } from "@/components/writing/SafeEmbed";
import { ShareActions } from "@/components/writing/ShareActions";
import {
  getApprovedComments,
  getPublicPost,
  getPublicPosts,
} from "@/lib/content/public";
import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata, getSiteUrl, safeJsonLd } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = isEnabledLocale(locale) ? locale : "en";
  const post = await getPublicPost(safeLocale, slug);
  if (!post) return {};
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: `/writing/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    type: "article",
    noIndex: post.status !== "published",
  });
}

export default async function WritingDetailPage({ params }: Props) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  if (!isEnabledLocale(locale)) notFound();
  const posts = await getPublicPosts(locale);
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const headings = post.blocks
    .filter(
      (
        block,
      ): block is Extract<(typeof post.blocks)[number], { type: "heading" }> =>
        block.type === "heading",
    )
    .map((block) => ({ id: block.id, text: block.text }));
  const index = posts.findIndex((item) => item.slug === post.slug);
  const previous = index > 0 ? posts[index - 1] : undefined;
  const next = index < posts.length - 1 ? posts[index + 1] : undefined;
  const comments = await getApprovedComments(post, locale);
  const canonical = new URL(
    `/${locale}/writing/${post.slug}`,
    getSiteUrl(),
  ).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: post.title,
    description: post.excerpt,
    url: canonical,
    inLanguage: locale,
    author: { "@type": "Person", name: "Ilyas Dal" },
    isAccessibleForFree: true,
  };

  return (
    <article className="writing-piece">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <ReadingTools headings={headings} />
      <div className="page-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href={`/${locale}`}>Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${locale}/writing`}>Writing</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </nav>
        <header className="article-header">
          <div className="article-header__meta">
            <span className="status-pill">{post.statusLabel}</span>
            <span>{post.contentType}</span>
            <span>{post.category}</span>
            <span>{post.readingMinutes} min read</span>
            {post.publishedAt ? (
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            ) : (
              <span>No publication date</span>
            )}
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <ul aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {post.status === "seed" && (
            <div className="seed-note">
              <strong>About this piece</strong>
              <p>
                This is a production-shaped editorial seed used to demonstrate
                the reading system. It has no invented publication date and is
                excluded from search indexing until Ilyas reviews and formally
                publishes it.
              </p>
            </div>
          )}
        </header>
      </div>
      <div className="article-layout page-shell">
        <aside className="article-aside">
          <span className="eyebrow">Reading note</span>
          <p>
            The contents remain readable without JavaScript. Diagrams include
            prose alternatives and code stays inside its own scroll region.
          </p>
          <ShareActions title={post.title} url={canonical} />
        </aside>
        <div className="article-body prose">
          {post.blocks.map((block, blockIndex) => {
            if (block.type === "paragraph")
              return <p key={blockIndex}>{block.text}</p>;
            if (block.type === "heading")
              return (
                <h2 id={block.id} key={block.id}>
                  <a href={`#${block.id}`} aria-label={`Link to ${block.text}`}>
                    #
                  </a>
                  {block.text}
                </h2>
              );
            if (block.type === "quote")
              return <blockquote key={blockIndex}>{block.text}</blockquote>;
            if (block.type === "callout")
              return (
                <aside className="article-callout" key={blockIndex}>
                  <strong>{block.title}</strong>
                  <p>{block.text}</p>
                </aside>
              );
            if (block.type === "code")
              return <CodeSnippet key={blockIndex} {...block} />;
            if (block.type === "mermaid")
              return <MermaidDiagram key={blockIndex} {...block} />;
            if (block.type === "embed")
              return <SafeEmbed key={blockIndex} {...block} />;
            if (block.type === "media")
              return (
                <figure className="article-media" key={blockIndex}>
                  <Image
                    src={block.url}
                    alt={block.alt}
                    width={block.width}
                    height={block.height}
                    sizes="(max-width: 920px) calc(100vw - 2rem), 58vw"
                    unoptimized
                  />
                  {block.caption && <figcaption>{block.caption}</figcaption>}
                </figure>
              );
            return (
              <div
                className="article-divider"
                role="separator"
                key={blockIndex}
              >
                {block.label && <span>{block.label}</span>}
              </div>
            );
          })}
        </div>
      </div>
      <div className="page-shell">
        <nav
          className="publication-adjacent"
          aria-label="Adjacent publications"
        >
          <div>
            {previous && (
              <>
                <span>Previous</span>
                <Link href={`/${locale}/writing/${previous.slug}`}>
                  {previous.title}
                </Link>
              </>
            )}
          </div>
          <div>
            {next && (
              <>
                <span>Next</span>
                <Link href={`/${locale}/writing/${next.slug}`}>
                  {next.title}
                </Link>
              </>
            )}
          </div>
          {!previous && !next && (
            <p>
              This is the first readable seed in the publication. Future
              published pieces will appear here as previous and next links.
            </p>
          )}
        </nav>
        <section className="comments-section" aria-labelledby="comments-title">
          <div>
            <span className="eyebrow">Discussion</span>
            <h2 id="comments-title">Add a thoughtful note.</h2>
            {comments.length === 0 ? (
              <p>
                No approved notes yet. Start the discussion; submissions appear
                only after moderation.
              </p>
            ) : (
              <ol className="comment-list">
                {comments.map((comment) => (
                  <li key={comment.id}>
                    <header>
                      <strong>{comment.displayName}</strong>
                      <time dateTime={comment.createdAt}>
                        {new Intl.DateTimeFormat(locale, {
                          dateStyle: "medium",
                        }).format(new Date(comment.createdAt))}
                      </time>
                    </header>
                    <p>{comment.body}</p>
                  </li>
                ))}
              </ol>
            )}
            <Link href={`/${locale}/comment-policy`}>
              Read the comment policy
            </Link>
          </div>
          {post.commentsEnabled !== false ? (
            <LazyCommentForm postSlug={post.slug} locale={locale} />
          ) : (
            <div className="calendar-unavailable">
              <strong>Comments are closed for this piece.</strong>
              <p>The published discussion remains readable.</p>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
