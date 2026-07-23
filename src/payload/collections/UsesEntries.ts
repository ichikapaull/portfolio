import type { CollectionConfig, Where } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { managedExternalUrl, readyLocalesField } from "@/payload/fields/common";

export const UsesEntries: CollectionConfig = {
  slug: "uses-entries",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) =>
      req.user
        ? true
        : ({
            and: [
              { enabled: { equals: true } },
              { readyLocales: { contains: req.locale === "tr" ? "tr" : "en" } },
            ],
          } as Where),
    update: isAdmin,
  },
  admin: {
    useAsTitle: "label",
    defaultColumns: ["label", "category", "enabled", "order"],
  },
  fields: [
    {
      name: "label",
      type: "text",
      localized: true,
      required: true,
      maxLength: 120,
    },
    { name: "description", type: "textarea", localized: true, maxLength: 500 },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        "hardware",
        "operating-systems",
        "editor",
        "terminal",
        "development",
        "ai-tools",
        "applications",
      ],
      index: true,
    },
    managedExternalUrl("url", "Verified product URL"),
    readyLocalesField(),
    { name: "enabled", type: "checkbox", defaultValue: false, index: true },
    { name: "order", type: "number", required: true, defaultValue: 100 },
  ],
  versions: { maxPerDoc: 20 },
};
