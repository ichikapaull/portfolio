import path from "node:path";

import type { CollectionConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";

const mediaDir = process.env.MEDIA_DIR ?? path.resolve(process.cwd(), "media");

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) =>
      (req.user as { role?: string } | null)?.role === "admin"
        ? true
        : { public: { equals: true } },
    update: isAdmin,
  },
  admin: {
    useAsTitle: "filename",
  },
  upload: {
    staticDir: mediaDir,
    pasteURL: false,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    adminThumbnail: "card",
    imageSizes: [
      {
        name: "card",
        width: 720,
        height: 540,
        fit: "cover",
        formatOptions: { format: "webp" },
      },
      { name: "reading", width: 1280, fit: "inside", withoutEnlargement: true },
      {
        name: "social",
        width: 1200,
        height: 630,
        fit: "cover",
        formatOptions: { format: "webp" },
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      localized: true,
      required: true,
      maxLength: 240,
    },
    { name: "caption", type: "textarea", localized: true, maxLength: 500 },
    { name: "credit", type: "text", maxLength: 180 },
    { name: "public", type: "checkbox", defaultValue: false, required: true },
  ],
};
