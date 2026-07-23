import { describe, expect, it } from "vitest";

import { draftPosts, posts, visiblePosts } from "@/content/posts";
import { projects } from "@/content/projects";

describe("seed content honesty", () => {
  it("keeps Mentora explicitly in development", () => {
    const mentora = projects.find((project) => project.slug === "mentora");
    expect(mentora?.stage).toBe("in-development");
    expect(mentora?.stageLabel).toMatch(/development/i);
  });

  it("keeps the verified restaurant count scoped to the QR menu project", () => {
    const metricProjects = projects.filter((project) =>
      project.evidence?.some((metric) => metric.value === "84"),
    );
    expect(metricProjects.map((project) => project.slug)).toEqual([
      "qr-menu-system",
    ]);
    expect(metricProjects[0]?.evidence?.[0]?.label).toMatch(/restaurant/i);
  });

  it("does not present draft topics as published articles", () => {
    expect(draftPosts.length).toBeGreaterThan(0);
    expect(
      draftPosts.every((post) => post.status === "draft" && !post.publishedAt),
    ).toBe(true);
    expect(visiblePosts.every((post) => post.status !== "draft")).toBe(true);
    expect(posts.filter((post) => post.status === "published")).toHaveLength(0);
  });
});
