import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const getSettings = cache(async () => (await getPayloadClient()).findGlobal({ slug: 'site-settings' }))
export const getHome = cache(async () => (await getPayloadClient()).findGlobal({ slug: 'home-page', depth: 0 }))
export const getAbout = cache(async () => (await getPayloadClient()).findGlobal({ slug: 'about-page', depth: 1 }))
export const getAssessment = cache(async () => (await getPayloadClient()).findGlobal({ slug: 'assessment' }))

export const getSolutions = cache(async () => {
  const res = await (await getPayloadClient()).find({ collection: 'solutions', limit: 50, sort: 'order', depth: 0 })
  return res.docs
})

export const getIndustries = cache(async () => {
  const res = await (await getPayloadClient()).find({
    collection: 'industries',
    limit: 100,
    sort: 'order',
    depth: 0,
    where: { published: { equals: true } },
  })
  return res.docs
})

export const getIndustry = cache(async (slug: string) => {
  const res = await (await getPayloadClient()).find({
    collection: 'industries',
    limit: 1,
    depth: 1,
    where: { and: [{ slug: { equals: slug } }, { published: { equals: true } }] },
  })
  return res.docs[0] || null
})

export const siteUrl = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://mykazi.ai').replace(/\/$/, '')

export const calUrl = (calLink?: string | null) => (calLink ? `https://cal.com/${calLink.replace(/^https?:\/\/cal\.com\//, '')}` : null)
