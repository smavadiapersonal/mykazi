import type { GlobalConfig } from 'payload'
import { SETTINGS_DEFAULTS } from '../seed/copy'
import { anyone, loggedIn } from '../access'
import { revalidateSite } from '../lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    { name: 'contactEmail', type: 'email', defaultValue: SETTINGS_DEFAULTS.contactEmail },
    { name: 'phone', type: 'text' },
    { name: 'location', type: 'text', admin: { description: 'Not shown on the site.' } },
    {
      name: 'calLink',
      label: 'Cal.com booking link',
      type: 'text',
      admin: { description: 'Your Cal.com event path, e.g. "kazi/discovery-call". Leave empty to show only the contact form.' },
    },
    { name: 'footerBlurb', type: 'textarea', defaultValue: SETTINGS_DEFAULTS.footerBlurb },
    { name: 'linkedin', type: 'text', label: 'LinkedIn URL' },
  ],
}
