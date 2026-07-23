import type { CollectionConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { slugField } from "@/payload/fields/common";

export const Categories: CollectionConfig = {
  slug: "categories",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: () => true,
    update: isAdmin,
  },
  admin: { useAsTitle: "label", defaultColumns: ["label", "slug", "order"] },
  fields: [
    {
      name: "label",
      type: "text",
      localized: true,
      required: true,
      maxLength: 80,
    },
    slugField(),
    { name: "description", type: "textarea", localized: true, maxLength: 320 },
    {
      name: "order",
      type: "number",
      defaultValue: 100,
      required: true,
      index: true,
    },
  ],
};
