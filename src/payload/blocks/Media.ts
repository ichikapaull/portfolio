import type { Block } from "payload";

export const MediaBlock: Block = {
  slug: "mediaBlock",
  interfaceName: "MediaBlock",
  fields: [
    {
      name: "media",
      type: "relationship",
      relationTo: "media",
      required: true,
    },
    { name: "wide", type: "checkbox", defaultValue: false },
  ],
};
