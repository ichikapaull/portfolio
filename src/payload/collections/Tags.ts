import type { CollectionConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { slugField } from "@/payload/fields/common";

export const Tags: CollectionConfig = {
  slug: "tags",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: () => true,
    update: isAdmin,
  },
  admin: { useAsTitle: "label", defaultColumns: ["label", "slug"] },
  fields: [
    {
      name: "label",
      type: "text",
      localized: true,
      required: true,
      maxLength: 80,
    },
    slugField(),
  ],
};
