import type { GlobalConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { revalidateSite } from '../lib/revalidate'
import { defaultTasks } from '../seed/data'

export const Assessment: GlobalConfig = {
  slug: 'assessment',
  label: 'Assessment',
  admin: {
    group: 'Pages',
    description: 'The free automation assessment at /assessment. Change the intro, the task choices and what each one recommends.',
  },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    { name: 'headline', type: 'text', defaultValue: 'Get your free automation plan' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue: 'Answer eight quick questions about your business. In about three minutes you get the three automations that would save you the most time, with an estimate of what they are worth.',
    },
    {
      name: 'tasks',
      label: 'Task choices',
      type: 'array',
      defaultValue: defaultTasks,
      admin: { description: 'The "what eats your time" options. Link each to the automation it should recommend.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'key', type: 'text', required: true, admin: { description: 'Short id, no spaces.' } },
        { name: 'solutionSlug', type: 'text', required: true, admin: { description: 'Slug of the automation to recommend.' } },
      ],
    },
    {
      name: 'goals',
      type: 'array',
      defaultValue: [
        { label: 'Stop missing calls and leads' },
        { label: 'Cut no-shows and cancellations' },
        { label: 'Free up staff time' },
        { label: 'Grow reviews and repeat customers' },
        { label: 'Lower costs' },
      ],
      fields: [{ name: 'label', type: 'text', required: true }],
    },
    {
      name: 'resultNote',
      type: 'textarea',
      defaultValue: 'Estimates assume Kazi recovers about half of your missed calls, that half of those become bookings, and that about 60% of the time spent on the tasks you picked can be automated. Your real numbers depend on your business; we will go through them on a call.',
    },
  ],
}
