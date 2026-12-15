import type { CollectionConfig } from 'payload'
import { loggedIn } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Partner', plural: 'Partners' },
  admin: {
    useAsTitle: 'email',
    group: 'Settings',
    defaultColumns: ['name', 'email', 'role'],
  },
  auth: true,
  access: {
    create: loggedIn,
    read: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'partner',
      options: [
        { label: 'Partner (full access)', value: 'partner' },
        { label: 'Editor (content only)', value: 'editor' },
      ],
    },
  ],
}
