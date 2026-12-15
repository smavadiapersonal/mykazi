export type AssessmentAnswers = {
  industry: string
  teamSize: string
  callsPerWeek: number
  missRate: number
  customerValue: number
  software: string
  tasks: string[]
  hoursPerWeek: number
  goal: string
  timing: string
  name: string
  business: string
  email: string
  phone: string
  city: string
  honeypot?: string
}

const WEEKS_PER_MONTH = 4.33

/** Conservative estimates: half of missed calls recovered, half of those book; 60% of task time automated. */
export function estimate(a: Pick<AssessmentAnswers, 'callsPerWeek' | 'missRate' | 'customerValue' | 'hoursPerWeek'>) {
  const calls = Math.max(0, Number(a.callsPerWeek) || 0)
  const missRate = Math.min(1, Math.max(0, Number(a.missRate) || 0))
  const value = Math.max(0, Math.min(100000, Number(a.customerValue) || 0))
  const hours = Math.max(0, Math.min(80, Number(a.hoursPerWeek) || 0))
  const missedPerWeek = Math.round(calls * missRate)
  const estRevenue = Math.round((missedPerWeek * WEEKS_PER_MONTH * 0.5 * 0.5 * value) / 10) * 10
  const estHoursSaved = Math.round(hours * WEEKS_PER_MONTH * 0.6)
  return { missedPerWeek, estRevenue, estHoursSaved }
}

export function scoreLead(a: Pick<AssessmentAnswers, 'timing' | 'hoursPerWeek' | 'teamSize'>, missedPerWeek: number): 'hot' | 'warm' | 'cold' {
  const bigPain = missedPerWeek >= 10 || a.hoursPerWeek >= 10
  if (a.timing === 'This month') return 'hot'
  if (a.timing === 'In the next 3 months' && bigPain) return 'hot'
  if (a.timing === 'Just exploring' && !bigPain && a.hoursPerWeek < 5) return 'cold'
  return 'warm'
}
