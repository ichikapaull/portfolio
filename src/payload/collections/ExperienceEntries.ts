import type { CollectionConfig, Where } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { readyLocalesField } from "@/payload/fields/common";

export const ExperienceEntries: CollectionConfig = {
  slug: "experience-entries",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) =>
      req.user
        ? true
        : ({
            and: [
              { public: { equals: true } },
              { readyLocales: { contains: req.locale === "tr" ? "tr" : "en" } },
            ],
          } as Where),
    update: isAdmin,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "organization", "entryType", "public"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      maxLength: 140,
    },
    { name: "organization", type: "text", required: true, maxLength: 160 },
    {
      name: "summary",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 900,
    },
    { name: "startDate", type: "date" },
    { name: "endDate", type: "date" },
    { name: "location", type: "text", maxLength: 160 },
    {
      name: "entryType",
      type: "select",
      options: ["work", "internship", "product"],
      required: true,
    },
    { name: "order", type: "number", defaultValue: 100, required: true },
    readyLocalesField(),
    { name: "public", type: "checkbox", defaultValue: false, index: true },
  ],
  versions: { maxPerDoc: 20 },
};
