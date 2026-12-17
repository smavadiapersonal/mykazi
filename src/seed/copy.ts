/**
 * Site copy that lives in Payload globals. Defaults apply to a fresh database; `updateCopy` swaps
 * the previous defaults for these on an existing one, but leaves anything a partner edited alone.
 */
import type { Payload } from 'payload'
import { defaultFaqs } from './data'

export const HOME_DEFAULTS = {
  headline: 'You grow the business. Kazi handles the busywork.',
  eyebrow: 'AI assistants for small businesses',
  subhead:
    'Kazi gives your business AI assistants that handle the repetitive work: answering calls, booking appointments, sending reminders and following up with every lead. You run more efficiently, win more of the customers who reach out, and get your time back to focus on growing the business.',
}

export const SETTINGS_DEFAULTS = {
  contactEmail: 'info@mykazi.ai',
  footerBlurb: 'AI assistants that take the repetitive work off small-business teams, so owners can focus on growth.',
}

export const ABOUT_DEFAULTS = {
  nameMeaning:
    'Kazi means "work" in Swahili. We chose it because the work is exactly what we take off your plate: the calls, confirmations, reminders and follow-ups that keep a business running but never grow it. Our AI assistants handle that, so owners can spend their time on customers, their team and growth. Consider it done.',
}

/**
 * Co-founder bios. Photos are static files in /public/team; drop a headshot there and set `photo`
 * here. A photo uploaded in the admin always wins over this file.
 */
export const FOUNDERS = [
  {
    name: 'Sunil Mavadia',
    role: 'Co-founder',
    photo: '/team/sunil-mavadia.jpg' as string | null,
    linkedin: 'https://www.linkedin.com/in/sunilmavadia/',
    bio: "Sunil has spent more than 20 years helping companies put new technology to work. As a Field CTO and engineering leader at enterprise software companies including CloudBees and CAST AI, he advised the technology leaders of some of the world's largest businesses on adopting AI safely, and he has written two books on putting AI agents to work responsibly. At Kazi he brings that same playbook to small businesses: find the repetitive work worth automating, set clear guardrails, and make sure every assistant pays for itself. He also speaks Swahili, which is where the name Kazi comes from.",
  },
  {
    name: 'Tony Wilmer',
    role: 'Co-founder',
    photo: '/team/tony-wilmer.jpg' as string | null,
    linkedin: 'https://www.linkedin.com/in/tony-wilmer/',
    bio: 'Tony is a solutions architect who has spent his career automating how work gets done, designing systems for teams in software, finance and insurance, defense and health care. He was a customer of CloudBees before he joined it as a Senior Solutions Architect, so he knows what it takes to make new tools work in a real business and not just in a demo. At Kazi he designs and builds each client\'s AI assistants, connects them to the tools the business already uses, and keeps them running reliably.',
  },
]

export const founderPhoto = (name: string) => FOUNDERS.find((f) => f.name === name)?.photo ?? null

const PLACEHOLDER_PARTNER = 'Partner name'

const PREVIOUS = {
  home: {
    headline: 'Your front desk, on autopilot.',
    eyebrow: 'AI automation for Colorado small businesses',
    subhead:
      'Kazi sets up AI that answers calls, books appointments, sends reminders and follows up with leads, so your team can focus on the people in front of them.',
  },
  settings: {
    contactEmail: 'hello@mykazi.ai',
    footerBlurb: 'AI that takes the repetitive work off small-business teams. Based in Colorado, working with businesses anywhere.',
  },
  about: {
    nameMeaning: 'Kazi means "work" in Swahili. Our job is to take the busywork off your plate. Consider it done.',
  },
}

type Slug = 'home-page' | 'site-settings' | 'about-page'

async function swap(payload: Payload, slug: Slug, previous: Record<string, string>, next: Record<string, string>) {
  const doc = (await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<string, unknown>
  const data: Record<string, string> = {}
  for (const key of Object.keys(next)) {
    const current = doc[key]
    if (current === undefined || current === null || current === '' || current === previous[key]) data[key] = next[key]
  }
  if (Object.keys(data).length === 0) return
  await payload.updateGlobal({ slug, data: data as never, depth: 0 })
  payload.logger.info(`Updated ${slug} copy: ${Object.keys(data).join(', ')}`)
}

/** Replaces the placeholder partner cards with the founder bios, unless a partner already edited them. */
async function swapFounders(payload: Payload) {
  const doc = await payload.findGlobal({ slug: 'about-page', depth: 0 })
  const partners = doc.partners || []
  if (partners.length > 0 && !partners.every((p) => p.name === PLACEHOLDER_PARTNER)) return
  await payload.updateGlobal({
    slug: 'about-page',
    data: { partners: FOUNDERS.map(({ name, role, bio, linkedin }) => ({ name, role, bio, linkedin })) },
    depth: 0,
  })
  payload.logger.info('Updated about-page partners with founder bios')
}

/** Location-free copy for content seeded before the site stopped mentioning Colorado. */
const OLD_FAQ_QUESTION = 'Do you only work in Colorado?'
const INDUSTRY_SEO: Record<string, string> = {
  'Kazi answers calls, books appointments, cuts no-shows and asks for reviews for salons and spas in Colorado and beyond.':
    'Kazi answers calls, books appointments, cuts no-shows and asks for reviews for salons and spas.',
  'Kazi answers new-patient calls, automates recall reminders and digital intake for dental practices in Colorado and beyond.':
    'Kazi answers new-patient calls, automates recall reminders and digital intake for dental practices.',
}

async function removeLocation(payload: Payload) {
  const home = await payload.findGlobal({ slug: 'home-page', depth: 0 })
  const faqs = home.faqs || []
  if (faqs.some((f) => f.question === OLD_FAQ_QUESTION)) {
    const next = defaultFaqs.find((f) => f.question === 'Where do you work?')!
    await payload.updateGlobal({
      slug: 'home-page',
      data: { faqs: faqs.map((f) => (f.question === OLD_FAQ_QUESTION ? { ...f, ...next } : f)) },
      depth: 0,
    })
    payload.logger.info('Replaced the Colorado FAQ')
  }
  for (const [oldText, newText] of Object.entries(INDUSTRY_SEO)) {
    const { docs } = await payload.find({ collection: 'industries', where: { seoDescription: { equals: oldText } }, depth: 0, limit: 10 })
    for (const doc of docs) await payload.update({ collection: 'industries', id: doc.id, data: { seoDescription: newText }, depth: 0 })
  }
}

export async function updateCopy(payload: Payload) {
  try {
    await swap(payload, 'home-page', PREVIOUS.home, HOME_DEFAULTS)
    await swap(payload, 'site-settings', PREVIOUS.settings, SETTINGS_DEFAULTS)
    await swap(payload, 'about-page', PREVIOUS.about, ABOUT_DEFAULTS)
    await swapFounders(payload)
    await removeLocation(payload)
  } catch (err) {
    payload.logger.error({ err }, 'Could not update site copy')
  }
}
