import type { CollectionConfig, Where } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { readyLocalesField, slugField } from "@/payload/fields/common";

export const Services: CollectionConfig = {
  slug: "services",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) => {
      if (req.user) return true;
      const locale = req.locale === "tr" ? "tr" : "en";
      return {
        and: [
          { enabled: { equals: true } },
          { readyLocales: { contains: locale } },
        ],
      } as Where;
    },
    update: isAdmin,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "entryKind", "enabled", "order"],
  },
  fields: [
    {
      name: "name",
      type: "text",
      localized: true,
      required: true,
      maxLength: 120,
    },
    slugField(),
    {
      name: "summary",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 500,
    },
    { name: "detail", type: "textarea", localized: true, maxLength: 1400 },
    {
      name: "idealFor",
      type: "array",
      localized: true,
      maxRows: 8,
      fields: [{ name: "item", type: "text", required: true, maxLength: 180 }],
    },
    {
      name: "deliverables",
      type: "array",
      localized: true,
      maxRows: 12,
      fields: [{ name: "item", type: "text", required: true, maxLength: 180 }],
    },
    {
      name: "entryKind",
      type: "select",
      options: ["service", "engagement-model"],
      required: true,
      defaultValue: "service",
      index: true,
    },
    {
      name: "relatedProjects",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
    },
    readyLocalesField(),
    { name: "enabled", type: "checkbox", defaultValue: false, index: true },
    {
      name: "order",
      type: "number",
      required: true,
      defaultValue: 100,
      index: true,
    },
  ],
  versions: { maxPerDoc: 20 },
};
