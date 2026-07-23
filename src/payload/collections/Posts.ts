import type { CollectionConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { publishedPostOrAdmin } from "@/payload/access/publication";
import {
  readyLocalesField,
  seoFields,
  slugField,
} from "@/payload/fields/common";

export const Posts: CollectionConfig = {
  slug: "posts",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: publishedPostOrAdmin,
    readVersions: isAdmin,
    update: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "contentType", "publishedAt", "_status"],
    preview: (document, { locale, req }) =>
      document.slug
        ? `${req.payload.config.serverURL}/api/preview?path=/${locale === "tr" ? "tr" : "en"}/writing/${encodeURIComponent(String(document.slug))}`
        : null,
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      maxLength: 140,
    },
    slugField(),
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 360,
    },
    { name: "body", type: "richText", localized: true, required: true },
    {
      name: "contentType",
      type: "select",
      required: true,
      options: [
        { label: "Article", value: "article" },
        { label: "Essay", value: "essay" },
        { label: "Tutorial", value: "tutorial" },
        { label: "Case study", value: "case-study" },
        { label: "Personal note", value: "personal-note" },
        { label: "Build log", value: "build-log" },
      ],
      index: true,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
      index: true,
    },
    { name: "tags", type: "relationship", relationTo: "tags", hasMany: true },
    { name: "cover", type: "relationship", relationTo: "media" },
    { name: "publishedAt", type: "date", index: true },
    { name: "substantivelyUpdatedAt", type: "date" },
    {
      name: "readingMinutes",
      type: "number",
      min: 1,
      max: 90,
      admin: { readOnly: true },
    },
    { name: "commentsEnabled", type: "checkbox", defaultValue: true },
    {
      name: "relatedProjects",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
    },
    {
      name: "relatedServices",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
    },
    readyLocalesField(),
    seoFields(),
  ],
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        if (data._status === "published" && !data.publishedAt) {
          return {
            ...data,
            publishedAt: originalDoc?.publishedAt ?? new Date().toISOString(),
          };
        }
        return data;
      },
    ],
  },
  versions: {
    maxPerDoc: 40,
    drafts: {
      autosave: { interval: 15000 },
      schedulePublish: true,
    },
  },
};
