import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { iconOptions } from '../lib/icons'
import { revalidateSite } from '../lib/revalidate'

export const Industries: CollectionConfig = {
  slug: 'industries',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'slug', 'published', 'order'],
    description: 'Each industry gets its own page at /industries/<slug>. Add a new one any time.',
  },
  defaultSort: 'order',
  access: {
    read: ({ req }) => (req.user ? true : { published: { equals: true } }),
    create: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'e.g. "Salons and spas"' } },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar', description: 'Lowercase, dashes only, e.g. salons-spas' } },
    { name: 'published', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
    { name: 'icon', type: 'select', options: iconOptions, defaultValue: 'check', admin: { position: 'sidebar' } },
    { name: 'cardSummary', type: 'textarea', required: true, admin: { description: 'One sentence for the industry card.' } },
    { name: 'headline', type: 'text', required: true },
    { name: 'subhead', type: 'textarea', required: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'before',
      label: 'A day without Kazi',
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'after',
      label: 'A day with Kazi',
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'workflows',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    { name: 'tools', type: 'text', admin: { description: 'Comma-separated software this industry uses.' } },
    { name: 'complianceNote', type: 'textarea' },
    { name: 'seoTitle', type: 'text' },
    { name: 'seoDescription', type: 'textarea' },
  ],
}
