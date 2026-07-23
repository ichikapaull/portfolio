import type { CollectionConfig } from "payload";

import { isAdmin, isAdminField } from "@/payload/access/admin";
import { publishedOrAdmin } from "@/payload/access/publication";
import {
  readyLocalesField,
  seoFields,
  slugField,
} from "@/payload/fields/common";

const decisionFields = [
  "research",
  "solution",
  "productDecisions",
  "designDecisions",
  "technicalArchitecture",
  "challenges",
  "lessons",
  "futurePlans",
] as const;

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: publishedOrAdmin,
    readVersions: isAdmin,
    update: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "projectStage",
      "featured",
      "_status",
      "displayOrder",
    ],
    preview: (document, { locale, req }) =>
      document.slug
        ? `${req.payload.config.serverURL}/api/preview?path=/${locale === "tr" ? "tr" : "en"}/projects/${encodeURIComponent(String(document.slug))}`
        : null,
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      maxLength: 120,
    },
    slugField(),
    {
      name: "shortSummary",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 320,
    },
    { name: "longSummary", type: "textarea", localized: true, maxLength: 1200 },
    {
      name: "projectStage",
      type: "select",
      required: true,
      options: [
        { label: "In development", value: "in-development" },
        { label: "Ongoing", value: "ongoing" },
        { label: "Completed", value: "completed" },
        { label: "Paused", value: "paused" },
        { label: "Company", value: "company" },
        { label: "Status not supplied", value: "unspecified" },
      ],
      index: true,
    },
    {
      name: "startDate",
      type: "date",
      admin: { date: { pickerAppearance: "monthOnly" } },
    },
    {
      name: "completionDate",
      type: "date",
      admin: { date: { pickerAppearance: "monthOnly" } },
    },
    {
      name: "role",
      type: "text",
      localized: true,
      required: true,
      maxLength: 180,
    },
    { name: "problem", type: "richText", localized: true, required: true },
    { name: "context", type: "richText", localized: true },
    ...decisionFields.map((name) => ({
      name,
      type: "richText" as const,
      localized: true,
    })),
    {
      name: "evidence",
      type: "array",
      maxRows: 8,
      fields: [
        { name: "value", type: "text", required: true, maxLength: 40 },
        {
          name: "label",
          type: "text",
          localized: true,
          required: true,
          maxLength: 120,
        },
        { name: "context", type: "textarea", localized: true, maxLength: 500 },
        {
          name: "verificationNote",
          type: "textarea",
          maxLength: 800,
          hidden: true,
          access: {
            read: isAdminField,
            create: isAdminField,
            update: isAdminField,
          },
        },
      ],
    },
    {
      name: "capabilities",
      type: "select",
      hasMany: true,
      options: [
        { label: "AI", value: "ai" },
        { label: "Automation", value: "automation" },
        { label: "Web products", value: "web-products" },
        { label: "Digital systems", value: "digital-systems" },
      ],
    },
    {
      name: "stack",
      type: "array",
      maxRows: 30,
      fields: [
        { name: "technology", type: "text", required: true, maxLength: 80 },
      ],
    },
    { name: "repositoryUrl", type: "text", access: { read: isAdminField } },
    { name: "liveUrl", type: "text" },
    { name: "privateRepository", type: "checkbox", defaultValue: false },
    { name: "featured", type: "checkbox", defaultValue: false, index: true },
    {
      name: "displayOrder",
      type: "number",
      defaultValue: 100,
      required: true,
      index: true,
    },
    {
      name: "visualTreatment",
      type: "select",
      defaultValue: "graphite",
      options: ["graphite", "mentora", "stackon", "signal", "steel", "vault"],
      required: true,
    },
    readyLocalesField(),
    { name: "cover", type: "relationship", relationTo: "media" },
    {
      name: "gallery",
      type: "relationship",
      relationTo: "media",
      hasMany: true,
    },
    {
      name: "missingItems",
      label: "Missing real content",
      type: "array",
      maxRows: 30,
      fields: [
        {
          name: "item",
          type: "text",
          localized: true,
          required: true,
          maxLength: 180,
        },
      ],
      admin: {
        description:
          "Honest TODOs shown on the public case study. Never replace these with invented material.",
      },
    },
    {
      name: "relatedPosts",
      type: "relationship",
      relationTo: "posts",
      hasMany: true,
    },
    {
      name: "relatedServices",
      type: "relationship",
      relationTo: "services",
      hasMany: true,
    },
    seoFields(),
  ],
  versions: {
    maxPerDoc: 30,
    drafts: {
      autosave: { interval: 15000 },
      schedulePublish: true,
    },
  },
};
