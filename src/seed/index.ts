import type { Payload } from 'payload'
import { seedIndustries, seedSolutions } from './data'

/** Seeds starting content the first time the site runs against an empty database. */
export async function seedIfEmpty(payload: Payload) {
  const [solutions, industries] = await Promise.all([
    payload.count({ collection: 'solutions' }),
    payload.count({ collection: 'industries' }),
  ])
  if (solutions.totalDocs === 0) {
    for (const data of seedSolutions) await payload.create({ collection: 'solutions', data: data as any })
    payload.logger.info(`Seeded ${seedSolutions.length} automations`)
  }
  if (industries.totalDocs === 0) {
    for (const data of seedIndustries) await payload.create({ collection: 'industries', data: data as any })
    payload.logger.info(`Seeded ${seedIndustries.length} industries`)
  }
}
