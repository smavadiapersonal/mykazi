'use server'

import { headers } from 'next/headers'
import { planEmail } from '@/lib/emails'
import { calUrl, getAssessment, getPayloadClient, getSettings, getSolutions, siteUrl } from '@/lib/payload'
import { scoreLead, estimate, type AssessmentAnswers } from '@/lib/assessment'
import { isPhone } from '@/lib/phone'

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
const clean = (v: unknown, max = 500) => String(v ?? '').trim().slice(0, max)

// Very small in-memory rate limit per IP (resets on cold start); enough to slow down form spam.
const hits = new Map<string, number[]>()
async function rateLimited() {
  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 8
}

export type ContactState = { ok: boolean; error?: string }

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  if (clean(form.get('company_website'))) return { ok: true } // honeypot
  if (await rateLimited()) return { ok: false, error: 'Too many messages from this connection. Please email us instead.' }
  const name = clean(form.get('name'), 120)
  const email = clean(form.get('email'), 200)
  const phone = clean(form.get('phone'), 40)
  const message = clean(form.get('message'), 4000)
  if (!name || !isEmail(email)) return { ok: false, error: 'Please add your name and a valid email.' }
  if (!isPhone(phone)) return { ok: false, error: 'Please add a phone number we can reach you on.' }
  const payload = await getPayloadClient()
  await payload.create({
    collection: 'leads',
    overrideAccess: true,
    data: {
      source: 'contact',
      status: 'new',
      name,
      email,
      phone,
      businessName: clean(form.get('business'), 160),
      message,
    },
  })
  return { ok: true }
}

export type AssessmentResult =
  | {
      ok: true
      firstName: string
      estHoursSaved: number
      estRevenue: number
      recommendations: { title: string; summary: string; slug: string; icon?: string | null }[]
      note?: string | null
      bookUrl: string
    }
  | { ok: false; error: string }

export async function submitAssessment(answers: AssessmentAnswers): Promise<AssessmentResult> {
  if (clean(answers.honeypot)) return { ok: false, error: 'Something went wrong.' }
  if (await rateLimited()) return { ok: false, error: 'Too many submissions from this connection. Please try again later.' }
  const name = clean(answers.name, 120)
  const email = clean(answers.email, 200)
  const phone = clean(answers.phone, 40)
  if (!name || !isEmail(email)) return { ok: false, error: 'Please add your name and a valid email.' }
  if (!isPhone(phone)) return { ok: false, error: 'Please add a phone number we can reach you on.' }

  const [config, solutions, settings] = await Promise.all([getAssessment(), getSolutions(), getSettings()])
  const tasks = (config.tasks || []).filter((t) => answers.tasks.includes(t.key))
  const bySlug = new Map(solutions.map((s) => [s.slug, s]))

  // Recommend the automations behind the chosen tasks, then fill to three with the most common wins.
  const slugs: string[] = []
  for (const t of tasks) if (!slugs.includes(t.solutionSlug) && bySlug.has(t.solutionSlug)) slugs.push(t.solutionSlug)
  for (const s of ['ai-receptionist', 'booking-reminders', 'lead-follow-up', ...solutions.map((x) => x.slug)]) {
    if (slugs.length >= 3) break
    if (!slugs.includes(s) && bySlug.has(s)) slugs.push(s)
  }
  const recommendations = slugs.slice(0, 3).map((s) => {
    const sol = bySlug.get(s)!
    return { title: sol.title, summary: sol.summary, slug: sol.slug, icon: sol.icon }
  })

  const { missedPerWeek, estHoursSaved, estRevenue } = estimate(answers)
  const score = scoreLead(answers, missedPerWeek)
  const bookUrl = `${siteUrl}/book`

  const payload = await getPayloadClient()
  await payload.create({
    collection: 'leads',
    overrideAccess: true,
    data: {
      source: 'assessment',
      status: 'new',
      score,
      name,
      email,
      phone,
      businessName: clean(answers.business, 160),
      city: clean(answers.city, 120),
      industry: clean(answers.industry, 120),
      teamSize: clean(answers.teamSize, 40),
      assessment: {
        callsPerWeek: answers.callsPerWeek,
        missedPerWeek,
        customerValue: answers.customerValue,
        hoursPerWeek: answers.hoursPerWeek,
        software: clean(answers.software, 300),
        tasks: tasks.map((t) => t.label).join(', '),
        goal: clean(answers.goal, 200),
        timing: clean(answers.timing, 100),
        estHoursSaved,
        estRevenue,
        recommended: recommendations.map((r) => r.title).join(', '),
      },
    },
  })

  // Email the plan to the visitor. Failure here should not block the on-screen result.
  try {
    const { subject, html } = planEmail({ name, recommendations, estHoursSaved, estRevenue, bookUrl: calUrl(settings.calLink) || bookUrl })
    await payload.sendEmail({ to: email, subject, html })
  } catch (err) {
    payload.logger.error({ err }, 'Plan email failed')
  }

  return {
    ok: true,
    firstName: name.split(' ')[0],
    estHoursSaved,
    estRevenue,
    recommendations,
    note: config.resultNote,
    bookUrl: '/book',
  }
}
