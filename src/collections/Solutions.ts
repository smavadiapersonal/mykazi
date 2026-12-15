import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { iconOptions } from '../lib/icons'
import { revalidateSite } from '../lib/revalidate'

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  labels: { singular: 'Automation', plural: 'Automations' },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'order'],
    description: 'The automations Kazi offers. They appear on the Home and Solutions pages and power the assessment recommendations.',
  },
  defaultSort: 'order',
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: {
    afterChange: [() => revalidateSite()],
    afterDelete: [() => revalidateSite()],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
    { name: 'icon', type: 'select', options: iconOptions, defaultValue: 'check', admin: { position: 'sidebar' } },
    { name: 'summary', type: 'textarea', required: true, admin: { description: 'One sentence for cards.' } },
    { name: 'problem', type: 'textarea', required: true },
    { name: 'whatKaziDoes', label: 'What Kazi does', type: 'textarea', required: true },
    { name: 'example', type: 'textarea', admin: { description: 'A concrete example, e.g. "A call at 7pm gets a text back within a minute."' } },
    { name: 'tools', type: 'text', admin: { description: 'Comma-separated tools it works with.' } },
  ],
}
