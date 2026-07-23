import type { Block } from "payload";

export const DividerBlock: Block = {
  slug: "divider",
  interfaceName: "DividerBlock",
  fields: [{ name: "label", type: "text", localized: true, maxLength: 80 }],
};
