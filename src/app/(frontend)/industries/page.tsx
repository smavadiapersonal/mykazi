import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { Icon } from '@/components/Icon'
import { getIndustries } from '@/lib/payload'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Kazi automates calls, bookings and follow-up for salons and spas, dental and medical offices, real estate teams and any small business with repetitive front-office work.',
}

export default async function IndustriesPage() {
  const industries = await getIndustries()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Industries</span>
          <h1>Built for small businesses that run on people.</h1>
          <p className="lead">If your day is full of calls, bookings, reminders and follow-up, Kazi can help, whatever you do.</p>
        </div>
      </section>
      <section className="section">
        <div className="container grid grid-3">
          {industries.map((i) => (
            <Link key={i.id} href={`/industries/${i.slug}`} className="card card-link">
              <span className="icon-tile">
                <Icon name={i.icon} />
              </span>
              <h2 style={{ fontSize: '1.4rem' }}>{i.name}</h2>
              <p className="muted">{i.cardSummary}</p>
              <span className="more">See how it works →</span>
            </Link>
          ))}
          <Link href="/assessment" className="card card-link card-dark">
            <span className="icon-tile">
              <Icon name="sparkle" />
            </span>
            <h2 style={{ fontSize: '1.4rem' }}>Don’t see your industry?</h2>
            <p className="muted">We also work with clinics, studios, law and accounting offices, contractors, property managers and more. Take the assessment and we will tailor the plan.</p>
            <span className="more">Take the free assessment →</span>
          </Link>
        </div>
      </section>
      <Closing />
    </>
  )
}
