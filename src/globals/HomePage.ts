import type { GlobalConfig } from 'payload'
import { anyone, loggedIn } from '../access'
import { revalidateSite } from '../lib/revalidate'
import { defaultFaqs } from '../seed/data'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  admin: { group: 'Pages' },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [() => revalidateSite()] },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: 'AI automation for Colorado small businesses' },
    { name: 'headline', type: 'text', required: true, defaultValue: 'Your front desk, on autopilot.' },
    {
      name: 'subhead',
      type: 'textarea',
      required: true,
      defaultValue:
        'Kazi sets up AI that answers calls, books appointments, sends reminders and follows up with leads, so your team can focus on the people in front of them.',
    },
    {
      name: 'pillars',
      type: 'array',
      maxRows: 3,
      defaultValue: [
        { title: 'Never miss a customer', body: 'AI answers calls and texts around the clock, books into your calendar, and hands off to a person when it should.' },
        { title: 'Hours back every week', body: 'Reminders, confirmations, intake forms, review requests and follow-ups run on their own.' },
        { title: 'Done for you', body: 'No tech team needed. Kazi sets it up inside the tools you already use, and keeps it running.' },
      ],
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    {
      name: 'problems',
      label: 'The problem cards',
      type: 'array',
      maxRows: 3,
      defaultValue: [
        { title: 'Calls go to voicemail', body: 'When the front desk is busy with a client, the next caller often books with someone else.' },
        { title: 'No-shows cost real money', body: 'An empty chair or exam room is time you pay for and can never sell again.' },
        { title: 'Admin eats the day', body: 'Confirmations, forms, reminders and follow-ups pile up after hours, every day.' },
      ],
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    {
      name: 'foundingTitle',
      type: 'text',
      defaultValue: 'Now welcoming our first clients',
    },
    {
      name: 'foundingBody',
      type: 'textarea',
      defaultValue:
        "Kazi is new, local and hands-on. Our first clients work directly with the founders, and we shape every build around how your business actually runs.",
    },
    {
      name: 'faqs',
      type: 'array',
      defaultValue: defaultFaqs,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    { name: 'closingLine', type: 'text', defaultValue: 'Tell us your most repetitive task.' },
  ],
}
