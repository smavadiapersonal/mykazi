'use client'

import Link from 'next/link'
import { useMemo, useState, useTransition } from 'react'
import { submitAssessment, type AssessmentResult } from '@/app/(frontend)/actions'
import type { AssessmentAnswers } from '@/lib/assessment'
import { isPhone } from '@/lib/phone'
import { Icon } from './Icon'

type Props = {
  industries: string[]
  tasks: { label: string; key: string }[]
  goals: string[]
  initialIndustry?: string
}

const TEAM = ['Just me', '2 to 5', '6 to 15', '16 to 50', 'More than 50']
const CALLS = [
  { label: 'Fewer than 25', value: 15 },
  { label: '25 to 75', value: 50 },
  { label: '75 to 150', value: 110 },
  { label: 'More than 150', value: 200 },
]
const MISS = [
  { label: 'Almost none', value: 0.03 },
  { label: 'About 1 in 10', value: 0.1 },
  { label: 'About 1 in 4', value: 0.25 },
  { label: 'About half or more', value: 0.5 },
]
const HOURS = [
  { label: 'Under 5 hours', value: 3 },
  { label: '5 to 10 hours', value: 7.5 },
  { label: '10 to 20 hours', value: 15 },
  { label: 'More than 20 hours', value: 25 },
]
const TIMING = ['This month', 'In the next 3 months', 'Later this year', 'Just exploring']
const STEPS = 8

const Check = () => (
  <span className="box" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  </span>
)

function Choice({ selected, onClick, children, multi = false }: { selected: boolean; onClick: () => void; children: React.ReactNode; multi?: boolean }) {
  return (
    <button type="button" className="option" {...(multi ? { role: 'checkbox', 'aria-checked': selected } : { 'aria-pressed': selected })} onClick={onClick}>
      <Check />
      <span>{children}</span>
    </button>
  )
}

const money = (n: number) => `$${n.toLocaleString('en-US')}`

export function AssessmentQuiz({ industries, tasks, goals, initialIndustry }: Props) {
  const [step, setStep] = useState(initialIndustry ? 2 : 1)
  const [otherIndustry, setOtherIndustry] = useState('')
  const [a, setA] = useState<AssessmentAnswers>({
    industry: initialIndustry || '',
    teamSize: '',
    callsPerWeek: 0,
    missRate: -1,
    customerValue: 150,
    software: '',
    tasks: [],
    hoursPerWeek: 0,
    goal: '',
    timing: '',
    name: '',
    business: '',
    email: '',
    phone: '',
    city: '',
    honeypot: '',
  })
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [pending, startTransition] = useTransition()
  const set = <K extends keyof AssessmentAnswers>(k: K, v: AssessmentAnswers[K]) => setA((s) => ({ ...s, [k]: v }))

  const industryValue = a.industry === 'Other' ? otherIndustry.trim() : a.industry
  const canNext = useMemo(() => {
    switch (step) {
      case 1:
        return Boolean(industryValue)
      case 2:
        return Boolean(a.teamSize)
      case 3:
        return a.callsPerWeek > 0 && a.missRate >= 0
      case 4:
        return true
      case 5:
        return a.tasks.length > 0
      case 6:
        return a.hoursPerWeek > 0
      case 7:
        return Boolean(a.goal && a.timing)
      case 8:
        return Boolean(a.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim()) && isPhone(a.phone))
      default:
        return false
    }
  }, [step, a, industryValue])

  const next = () => {
    if (!canNext) return
    if (step < STEPS) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    startTransition(async () => {
      const res = await submitAssessment({ ...a, industry: industryValue })
      setResult(res)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const toggleTask = (key: string) =>
    set('tasks', a.tasks.includes(key) ? a.tasks.filter((t) => t !== key) : a.tasks.length >= 3 ? a.tasks : [...a.tasks, key])

  if (result?.ok) {
    return (
      <div className="quiz">
        <div className="quiz-card" role="status">
          <span className="eyebrow">Your automation plan</span>
          <h2>{result.firstName}, here is where Kazi would start.</h2>
          <p className="muted">We also emailed a copy to you.</p>
          <div className="results-stats">
            <div className="stat">
              <strong>{result.estHoursSaved} hrs</strong>
              <span>of staff time saved each month</span>
            </div>
            <div className="stat">
              <strong>{result.estRevenue > 0 ? money(result.estRevenue) : 'More'}</strong>
              <span>{result.estRevenue > 0 ? 'a month in bookings recovered from missed calls' : 'consistency, fewer dropped balls'}</span>
            </div>
          </div>
          <h3 style={{ marginBottom: 8 }}>Your top three automations</h3>
          {result.recommendations.map((r) => (
            <div className="rec" key={r.slug}>
              <span className="icon-tile">
                <Icon name={r.icon} />
              </span>
              <div>
                <h3>
                  <Link href={`/solutions#${r.slug}`} className="text-link" style={{ color: 'inherit' }}>
                    {r.title}
                  </Link>
                </h3>
                <p>{r.summary}</p>
              </div>
            </div>
          ))}
          <div className="btn-row" style={{ marginTop: 24 }}>
            <Link href={result.bookUrl} className="btn btn-primary">
              Book a free 20-minute call to go through it
            </Link>
          </div>
          {result.note ? (
            <p className="fine-print" style={{ marginTop: 20 }}>
              {result.note}
            </p>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <div className="quiz">
      <div className="quiz-card">
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${(step / STEPS) * 100}%` }} />
        </div>
        <p className="progress-label">
          Step {step} of {STEPS}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            next()
          }}
        >
          {step === 1 && (
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>
                <h2>What kind of business do you run?</h2>
              </legend>
              <div className="options">
                {[...industries, 'Other'].map((i) => (
                  <Choice key={i} selected={a.industry === i} onClick={() => set('industry', i)}>
                    {i}
                  </Choice>
                ))}
              </div>
              {a.industry === 'Other' && (
                <div className="field">
                  <label htmlFor="q-other">Tell us your industry</label>
                  <input id="q-other" className="input" value={otherIndustry} onChange={(e) => setOtherIndustry(e.target.value)} placeholder="e.g. Veterinary clinic" autoFocus />
                </div>
              )}
            </fieldset>
          )}

          {step === 2 && (
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>
                <h2>How many people work in the business?</h2>
              </legend>
              <div className="options">
                {TEAM.map((t) => (
                  <Choice key={t} selected={a.teamSize === t} onClick={() => set('teamSize', t)}>
                    {t}
                  </Choice>
                ))}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <div>
              <h2>Tell us about your phone.</h2>
              <p className="label" style={{ fontWeight: 600, marginTop: 24 }}>
                About how many calls do you get a week?
              </p>
              <div className="options">
                {CALLS.map((c) => (
                  <Choice key={c.label} selected={a.callsPerWeek === c.value} onClick={() => set('callsPerWeek', c.value)}>
                    {c.label}
                  </Choice>
                ))}
              </div>
              <p className="label" style={{ fontWeight: 600 }}>
                How many go unanswered or to voicemail?
              </p>
              <div className="options">
                {MISS.map((m) => (
                  <Choice key={m.label} selected={a.missRate === m.value} onClick={() => set('missRate', m.value)}>
                    {m.label}
                  </Choice>
                ))}
              </div>
              <div className="field">
                <label htmlFor="q-value">
                  What is a typical booking or new customer worth? <span className="hint">(a rough guess is fine)</span>
                </label>
                <input
                  id="q-value"
                  className="input"
                  type="number"
                  min={0}
                  step={10}
                  inputMode="numeric"
                  value={a.customerValue}
                  onChange={(e) => set('customerValue', Number(e.target.value))}
                  style={{ maxWidth: 200 }}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2>Which software do you use to run the business?</h2>
              <p className="muted">Booking, practice management, CRM, calendar: whatever you use day to day. Skip it if you are not sure.</p>
              <div className="field" style={{ marginTop: 24 }}>
                <label htmlFor="q-software">Software</label>
                <input id="q-software" className="input" value={a.software} onChange={(e) => set('software', e.target.value)} placeholder="e.g. Vagaro and Google Calendar" />
              </div>
            </div>
          )}

          {step === 5 && (
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>
                <h2>Which tasks eat the most time?</h2>
              </legend>
              <p className="muted">Pick up to three.</p>
              <div className="options">
                {tasks.map((t) => (
                  <Choice key={t.key} multi selected={a.tasks.includes(t.key)} onClick={() => toggleTask(t.key)}>
                    {t.label}
                  </Choice>
                ))}
              </div>
            </fieldset>
          )}

          {step === 6 && (
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend>
                <h2>Roughly how many hours a week does your team spend on those tasks?</h2>
              </legend>
              <div className="options">
                {HOURS.map((h) => (
                  <Choice key={h.label} selected={a.hoursPerWeek === h.value} onClick={() => set('hoursPerWeek', h.value)}>
                    {h.label}
                  </Choice>
                ))}
              </div>
            </fieldset>
          )}

          {step === 7 && (
            <div>
              <h2>What matters most right now?</h2>
              <div className="options">
                {goals.map((g) => (
                  <Choice key={g} selected={a.goal === g} onClick={() => set('goal', g)}>
                    {g}
                  </Choice>
                ))}
              </div>
              <p className="label" style={{ fontWeight: 600 }}>
                When would you like help in place?
              </p>
              <div className="options">
                {TIMING.map((t) => (
                  <Choice key={t} selected={a.timing === t} onClick={() => set('timing', t)}>
                    {t}
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {step === 8 && (
            <div>
              <h2>Where should we send your plan?</h2>
              <p className="muted">Your results appear on the next screen, and we email you a copy.</p>
              <div className="form" style={{ marginTop: 24 }}>
                <div className="hp" aria-hidden="true">
                  <label>
                    Leave this empty
                    <input tabIndex={-1} autoComplete="off" value={a.honeypot} onChange={(e) => set('honeypot', e.target.value)} />
                  </label>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="q-name">Your name</label>
                    <input id="q-name" className="input" required autoComplete="name" value={a.name} onChange={(e) => set('name', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="q-business">Business name</label>
                    <input id="q-business" className="input" autoComplete="organization" value={a.business} onChange={(e) => set('business', e.target.value)} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="q-email">Email</label>
                    <input id="q-email" className="input" type="email" required autoComplete="email" value={a.email} onChange={(e) => set('email', e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="q-phone">Phone</label>
                    <input
                      id="q-phone"
                      className="input"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(303) 555-0123"
                      value={a.phone}
                      onChange={(e) => set('phone', e.target.value)}
                      aria-describedby="q-phone-hint"
                    />
                    <span id="q-phone-hint" className="hint">
                      {a.phone.trim() && !isPhone(a.phone) ? 'Please enter a full phone number, including area code.' : 'So we can walk you through your plan.'}
                    </span>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="q-city">City</label>
                  <input id="q-city" className="input" autoComplete="address-level2" value={a.city} onChange={(e) => set('city', e.target.value)} placeholder="e.g. Denver" />
                </div>
                <p className="fine-print">
                  By continuing you agree that Kazi may contact you about your plan. We never sell or share your details. See our <Link href="/privacy">privacy policy</Link>.
                </p>
              </div>
            </div>
          )}

          {result && !result.ok ? (
            <p className="form-error" role="alert">
              {result.error}
            </p>
          ) : null}

          <div className="quiz-nav">
            {step > 1 ? (
              <button type="button" className="back-btn" onClick={() => setStep(step - 1)}>
                ← Back
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn-primary" disabled={!canNext || pending}>
              {step === STEPS ? (pending ? 'Building your plan…' : 'See my plan') : step === 4 && !a.software ? 'Skip' : 'Next'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
