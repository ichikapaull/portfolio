import type { GlobalConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";

const routeOptions = [
  { label: "Ana sayfa", value: "home" },
  { label: "Projeler", value: "projects" },
  { label: "Hizmetler", value: "services" },
  { label: "Yazılar", value: "writing" },
  { label: "Hakkımda", value: "about" },
  { label: "Şimdi", value: "now" },
  { label: "Özgeçmiş", value: "resume" },
  { label: "Kullandıklarım", value: "uses" },
  { label: "StackON", value: "stackon" },
  { label: "İletişim", value: "contact" },
  { label: "Gizlilik", value: "privacy" },
  { label: "Yorum ilkeleri", value: "comment-policy" },
];

const navigationArray = (name: string, label: string) => ({
  name,
  label,
  type: "array" as const,
  maxRows: 12,
  fields: [
    {
      name: "route",
      type: "select" as const,
      options: routeOptions,
      required: true,
    },
    {
      name: "label",
      type: "text" as const,
      localized: true,
      required: true,
      maxLength: 48,
    },
    { name: "enabled", type: "checkbox" as const, defaultValue: true },
  ],
});

export const NavigationSettings: GlobalConfig = {
  slug: "navigation-settings",
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    navigationArray("primary", "Ana navigasyon"),
    navigationArray("secondary", "İkincil navigasyon"),
  ],
  versions: { max: 20 },
};
