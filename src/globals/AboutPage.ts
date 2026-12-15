import type { GlobalConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { revalidateSite } from '../lib/revalidate'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    { name: 'headline', type: 'text', defaultValue: 'We started Kazi to give small teams their time back.' },
    {
      name: 'story',
      type: 'textarea',
      defaultValue:
        "Small businesses run on a handful of people doing everything: serving customers, answering the phone, chasing paperwork. The AI tools that could help are built for companies with IT departments. Kazi closes that gap. We find the repetitive work in your day, automate it inside the tools you already use, and keep it running, so your team can spend its time on the people in front of them.",
    },
    {
      name: 'nameMeaning',
      type: 'textarea',
      defaultValue: 'Kazi means "work" in Swahili. Our job is to take the busywork off your plate. Consider it done.',
    },
    {
      name: 'partners',
      type: 'array',
      defaultValue: [
        { name: 'Partner name', role: 'Co-founder', bio: 'Add a short bio from the admin: background, what you bring to clients, and a personal note.' },
        { name: 'Partner name', role: 'Co-founder', bio: 'Add a short bio from the admin: background, what you bring to clients, and a personal note.' },
      ],
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'role', type: 'text' },
        { name: 'bio', type: 'textarea' },
        { name: 'photo', type: 'upload', relationTo: 'media' },
        { name: 'linkedin', type: 'text' },
      ],
    },
    {
      name: 'principles',
      type: 'array',
      defaultValue: [
        { title: 'Your data stays yours', body: 'We build on accounts you own, collect only what a workflow needs, and never sell or share customer data.' },
        { title: 'People stay in charge', body: 'AI drafts and handles the routine. Your team approves anything that matters and can step in any time.' },
        { title: 'Plain answers', body: 'No jargon and no long contracts. If something is not worth automating, we will say so.' },
      ],
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
  ],
}
