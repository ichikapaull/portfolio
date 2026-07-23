import type { Block } from "payload";

export const CalloutBlock: Block = {
  slug: "callout",
  interfaceName: "CalloutBlock",
  fields: [
    {
      name: "tone",
      type: "select",
      defaultValue: "note",
      options: ["note", "important", "warning"],
      required: true,
    },
    { name: "title", type: "text", localized: true, maxLength: 120 },
    {
      name: "body",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 1200,
    },
  ],
};
