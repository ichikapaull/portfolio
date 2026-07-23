import type { Field } from "payload";

export const slugField = (): Field => ({
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    description: "Shared across locales. Lowercase words separated by hyphens.",
  },
  validate: (value: unknown) => {
    if (
      typeof value !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    ) {
      return "Use lowercase letters, numbers, and hyphens only.";
    }
    return true;
  },
});

export const readyLocalesField = (): Field => ({
  name: "readyLocales",
  type: "select",
  hasMany: true,
  required: true,
  defaultValue: ["en"],
  options: [
    { label: "English", value: "en" },
    { label: "Turkish", value: "tr" },
  ],
  admin: {
    description:
      "Mark a locale ready only after every required localized field is complete.",
  },
});

export const seoFields = (): Field => ({
  name: "seo",
  type: "group",
  fields: [
    { name: "title", type: "text", localized: true, maxLength: 60 },
    { name: "description", type: "textarea", localized: true, maxLength: 160 },
    { name: "image", type: "relationship", relationTo: "media" },
  ],
});

export const managedExternalUrl = (name: string, label: string): Field => ({
  name,
  label,
  type: "text",
  validate: (value: unknown) => {
    if (!value) return true;
    if (typeof value !== "string") return "Enter a valid URL.";
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? true : "Only HTTPS URLs are allowed.";
    } catch {
      return "Enter a valid URL.";
    }
  },
});
