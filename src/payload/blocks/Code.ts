import type { Block } from "payload";

export const CodeBlock: Block = {
  slug: "code",
  interfaceName: "CodeBlock",
  fields: [
    { name: "code", type: "code", required: true },
    {
      name: "language",
      type: "select",
      defaultValue: "text",
      options: [
        "text",
        "bash",
        "css",
        "html",
        "javascript",
        "json",
        "sql",
        "typescript",
        "tsx",
      ],
      required: true,
    },
    { name: "filename", type: "text", maxLength: 160 },
    {
      name: "highlightLines",
      type: "text",
      admin: { description: "Example: 2,4-6" },
    },
    { name: "showLineNumbers", type: "checkbox", defaultValue: false },
  ],
};
