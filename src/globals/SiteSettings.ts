import type { GlobalConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { revalidateSite } from '../lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    { name: 'contactEmail', type: 'email', defaultValue: 'hello@mykazi.ai' },
    { name: 'phone', type: 'text' },
    { name: 'location', type: 'text', defaultValue: 'Colorado' },
    {
      name: 'calLink',
      label: 'Cal.com booking link',
      type: 'text',
      admin: { description: 'Your Cal.com event path, e.g. "kazi/discovery-call". Leave empty to show only the contact form.' },
    },
    { name: 'footerBlurb', type: 'textarea', defaultValue: 'AI that takes the repetitive work off small-business teams. Based in Colorado, working with businesses anywhere.' },
    { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
  ],
}
