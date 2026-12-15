import type { CollectionConfig } from 'payload'
import { loggedIn } from '../access'
import { leadAlertEmail } from '../lib/emails'

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    group: 'Leads',
    defaultColumns: ['name', 'businessName', 'source', 'score', 'status', 'createdAt'],
    listSearchableFields: ['name', 'businessName', 'email', 'phone'],
    description: 'Everyone who took the assessment, sent the contact form or booked a call.',
  },
  defaultSort: '-createdAt',
  access: {
    // Website forms create leads on the server with overrideAccess, so the public API stays closed.
    create: loggedIn,
    read: loggedIn,
    update: loggedIn,
    delete: loggedIn,
  },
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create') return doc
        const to = (process.env.LEAD_ALERT_EMAILS || '').split(',').map((s) => s.trim()).filter(Boolean)
        if (!to.length) {
          req.payload.logger.info(`New lead ${doc.id} (${doc.source}); set LEAD_ALERT_EMAILS to get email alerts.`)
          return doc
        }
        try {
          const { subject, html } = leadAlertEmail(doc)
          await req.payload.sendEmail({ to, subject, html })
        } catch (err) {
          req.payload.logger.error({ err }, 'Lead alert email failed')
        }
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          defaultValue: 'new',
          required: true,
          options: [
            { label: 'New', value: 'new' },
            { label: 'Contacted', value: 'contacted' },
            { label: 'Call booked', value: 'booked' },
            { label: 'Proposal sent', value: 'proposal' },
            { label: 'Won', value: 'won' },
            { label: 'Lost', value: 'lost' },
          ],
        },
        {
          name: 'score',
          type: 'select',
          options: [
            { label: 'Hot', value: 'hot' },
            { label: 'Warm', value: 'warm' },
            { label: 'Cold', value: 'cold' },
          ],
        },
        {
          name: 'source',
          type: 'select',
          required: true,
          options: [
            { label: 'Assessment', value: 'assessment' },
            { label: 'Contact form', value: 'contact' },
            { label: 'Booked call', value: 'booking' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'businessName', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', required: true },
        { name: 'phone', type: 'text' },
        { name: 'city', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'industry', type: 'text' },
        { name: 'teamSize', type: 'text' },
      ],
    },
    { name: 'message', type: 'textarea' },
    {
      name: 'assessment',
      type: 'group',
      admin: { condition: (data) => data?.source === 'assessment' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'callsPerWeek', type: 'number' },
            { name: 'missedPerWeek', type: 'number' },
            { name: 'customerValue', type: 'number', label: 'Value of a new customer ($)' },
            { name: 'hoursPerWeek', type: 'number', label: 'Hours/week on these tasks' },
          ],
        },
        { name: 'software', type: 'text' },
        { name: 'tasks', type: 'text', admin: { description: 'Tasks they picked' } },
        { name: 'goal', type: 'text' },
        { name: 'timing', type: 'text' },
        {
          type: 'row',
          fields: [
            { name: 'estHoursSaved', type: 'number', label: 'Est. hours saved / month' },
            { name: 'estRevenue', type: 'number', label: 'Est. revenue recovered / month ($)' },
          ],
        },
        { name: 'recommended', type: 'text', label: 'Recommended automations' },
      ],
    },
    {
      name: 'bookingTime',
      type: 'date',
      admin: { condition: (data) => data?.source === 'booking', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'notes',
      type: 'array',
      labels: { singular: 'Note', plural: 'Notes' },
      fields: [
        { name: 'text', type: 'textarea', required: true },
        { name: 'date', type: 'date', defaultValue: () => new Date().toISOString() },
      ],
    },
  ],
}
