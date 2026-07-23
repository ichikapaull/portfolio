import type { MetadataRoute } from "next";

import { getEnabledLocales } from "@/config/site";
import { getPublicPosts, getPublicProjects } from "@/lib/content/public";
import { getSiteUrl } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

const routes = [
  "",
  "/projects",
  "/services",
  "/writing",
  "/about",
  "/resume",
  "/uses",
  "/stackon",
  "/contact",
  "/privacy",
  "/comment-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const localeEntries = await Promise.all(
    getEnabledLocales().map(async (locale) => {
      const [projects, posts] = await Promise.all([
        getPublicProjects(locale as Locale),
        getPublicPosts(locale as Locale),
      ]);
      return [
        ...routes.map((route) => ({
          url: new URL(`/${locale}${route}`, siteUrl).toString(),
          changeFrequency: "monthly" as const,
          priority:
            route === ""
              ? 1
              : route === "/projects" || route === "/writing"
                ? 0.8
                : 0.6,
        })),
        ...projects.map((project) => ({
          url: new URL(
            `/${locale}/projects/${project.slug}`,
            siteUrl,
          ).toString(),
          changeFrequency: "monthly" as const,
          priority: project.slug === "mentora" ? 0.9 : 0.7,
        })),
        ...posts
          .filter((post) => post.status === "published")
          .map((post) => ({
            url: new URL(`/${locale}/writing/${post.slug}`, siteUrl).toString(),
            lastModified: post.updatedAt ?? post.publishedAt,
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
      ];
    }),
  );
  return localeEntries.flat();
}
