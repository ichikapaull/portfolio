import type { GlobalConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";
import { managedExternalUrl } from "@/payload/fields/common";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: "siteTitle",
      type: "text",
      localized: true,
      required: true,
      defaultValue: "Ilyas Dal",
    },
    {
      name: "positioning",
      type: "text",
      localized: true,
      required: true,
      defaultValue: "Ürün Odaklı Full-Stack Geliştirici",
    },
    {
      name: "specialization",
      type: "text",
      localized: true,
      required: true,
      defaultValue: "Yapay zekâ, otomasyon, web ürünleri ve dijital sistemler",
    },
    { name: "description", type: "textarea", localized: true, maxLength: 500 },
    { name: "availability", type: "text", localized: true, maxLength: 180 },
    { name: "contactPrompt", type: "text", localized: true, maxLength: 220 },
    {
      name: "contactEmailDisplay",
      type: "email",
      defaultValue: "ilyasdal@proton.me",
    },
    {
      name: "privacyContact",
      type: "email",
      defaultValue: "ilyasdal@proton.me",
    },
    managedExternalUrl("githubUrl", "GitHub URL"),
    managedExternalUrl("linkedinUrl", "LinkedIn URL"),
    managedExternalUrl("upworkUrl", "Upwork URL"),
    managedExternalUrl("calendlyUrl", "Calendly URL"),
    { name: "englishResume", type: "relationship", relationTo: "media" },
    { name: "turkishResume", type: "relationship", relationTo: "media" },
    {
      name: "defaultSeo",
      type: "group",
      fields: [
        { name: "title", type: "text", localized: true, maxLength: 60 },
        {
          name: "description",
          type: "textarea",
          localized: true,
          maxLength: 160,
        },
        { name: "image", type: "relationship", relationTo: "media" },
      ],
    },
  ],
  versions: { max: 20 },
};
