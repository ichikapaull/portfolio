import type { Block } from 'payload'

export const EmbedBlock: Block = {
  slug: 'embed',
  interfaceName: 'EmbedBlock',
  fields: [
    {
      name: 'provider',
      type: 'select',
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'X', value: 'x' },
        { label: 'LinkedIn', value: 'linkedin' },
      ],
      required: true,
    },
    {
      name: 'resourceId',
      type: 'text',
      required: true,
      maxLength: 180,
      admin: { description: 'Provider resource ID only. Never paste iframe HTML.' },
    },
    { name: 'title', type: 'text', localized: true, required: true, maxLength: 160 },
    { name: 'description', type: 'textarea', localized: true, maxLength: 400 },
  ],
}
