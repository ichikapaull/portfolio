import type { Block } from "payload";

export const EmbedBlock: Block = {
  slug: "embed",
  interfaceName: "EmbedBlock",
  fields: [
    {
      name: "provider",
      type: "select",
      options: [
        { label: "YouTube", value: "youtube" },
        { label: "X", value: "x" },
        { label: "LinkedIn", value: "linkedin" },
      ],
      required: true,
    },
    {
      name: "resourceId",
      type: "text",
      required: true,
      maxLength: 180,
      admin: {
        description: "Provider resource ID only. Never paste iframe HTML.",
      },
      validate: (
        value: unknown,
        { siblingData }: { siblingData?: unknown },
      ) => {
        if (typeof value !== "string") return "Enter a provider resource ID.";
        const provider = (siblingData as { provider?: string }).provider;
        if (provider === "youtube" && !/^[A-Za-z0-9_-]{6,20}$/.test(value))
          return "Enter only the YouTube video ID.";
        if (provider === "x" && !/^\d{5,24}$/.test(value))
          return "Enter only the numeric X status ID.";
        if (
          provider === "linkedin" &&
          !/^(?:urn:li:(?:share|activity):)?\d{5,24}$/.test(value)
        )
          return "Enter a LinkedIn share/activity ID.";
        return true;
      },
    },
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      maxLength: 160,
    },
    { name: "description", type: "textarea", localized: true, maxLength: 400 },
  ],
};
