import type { GlobalConfig } from "payload";

import { isAdmin } from "@/payload/access/admin";

const routeOptions = [
  { label: "Home", value: "home" },
  { label: "Work", value: "projects" },
  { label: "Services", value: "services" },
  { label: "Writing", value: "writing" },
  { label: "About", value: "about" },
  { label: "Now", value: "now" },
  { label: "Resume", value: "resume" },
  { label: "Uses", value: "uses" },
  { label: "StackON", value: "stackon" },
  { label: "Contact", value: "contact" },
  { label: "Privacy", value: "privacy" },
  { label: "Comment policy", value: "comment-policy" },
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
    navigationArray("primary", "Primary navigation"),
    navigationArray("secondary", "Secondary navigation"),
  ],
  versions: { max: 20 },
};
