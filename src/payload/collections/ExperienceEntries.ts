import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/payload/access/admin'

export const ExperienceEntries: CollectionConfig = {
  slug: 'experience-entries',
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) => (req.user ? true : { public: { equals: true } }),
    update: isAdmin,
  },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'organization', 'entryType', 'public'] },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true, maxLength: 140 },
    { name: 'organization', type: 'text', required: true, maxLength: 160 },
    { name: 'summary', type: 'textarea', localized: true, required: true, maxLength: 900 },
    { name: 'startDate', type: 'date' },
    { name: 'endDate', type: 'date' },
    { name: 'location', type: 'text', maxLength: 160 },
    { name: 'entryType', type: 'select', options: ['work', 'internship', 'product'], required: true },
    { name: 'order', type: 'number', defaultValue: 100, required: true },
    { name: 'public', type: 'checkbox', defaultValue: false, index: true },
  ],
  versions: { maxPerDoc: 20 },
}
