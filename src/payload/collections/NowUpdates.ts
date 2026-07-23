import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/payload/access/admin'
import { readyLocalesField } from '@/payload/fields/common'

export const NowUpdates: CollectionConfig = {
  slug: 'now-updates',
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: ({ req }) => (req.user ? true : { active: { equals: true } }),
    update: isAdmin,
  },
  admin: { useAsTitle: 'label', defaultColumns: ['label', 'active', 'updatedAt'] },
  fields: [
    { name: 'label', type: 'text', required: true, maxLength: 100, defaultValue: 'Current update' },
    { name: 'building', type: 'textarea', localized: true, required: true, maxLength: 800 },
    { name: 'learning', type: 'textarea', localized: true, maxLength: 800 },
    { name: 'reading', type: 'textarea', localized: true, maxLength: 800 },
    { name: 'city', type: 'text', required: true, maxLength: 100, admin: { description: 'Manual value only.' } },
    readyLocalesField(),
    { name: 'active', type: 'checkbox', defaultValue: false, index: true },
  ],
  timestamps: true,
  versions: { maxPerDoc: 12 },
}
