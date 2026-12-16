/**
 * Site copy that lives in Payload globals. Defaults apply to a fresh database; `updateCopy` swaps
 * the previous defaults for these on an existing one, but leaves anything a partner edited alone.
 */
import type { Payload } from 'payload'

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

export async function updateCopy(payload: Payload) {
  try {
    await swap(payload, 'home-page', PREVIOUS.home, HOME_DEFAULTS)
    await swap(payload, 'site-settings', PREVIOUS.settings, SETTINGS_DEFAULTS)
    await swap(payload, 'about-page', PREVIOUS.about, ABOUT_DEFAULTS)
  } catch (err) {
    payload.logger.error({ err }, 'Could not update site copy')
  }
}
