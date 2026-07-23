import type { Block } from "payload";

export const MermaidBlock: Block = {
  slug: "mermaid",
  interfaceName: "MermaidBlock",
  fields: [
    { name: "source", type: "code", required: true, maxLength: 12000 },
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      maxLength: 160,
    },
    {
      name: "description",
      type: "textarea",
      localized: true,
      required: true,
      maxLength: 1200,
      admin: {
        description:
          "A complete text equivalent for readers who cannot use the diagram.",
      },
    },
  ],
};
