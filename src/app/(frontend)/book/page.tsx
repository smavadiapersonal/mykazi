import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
import { calUrl, getSettings } from '@/lib/payload'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Book a free call',
  description: 'Book a free 20-minute call with Kazi to find the repetitive work in your business that AI can take off your plate.',
}

export default async function BookPage() {
  const settings = await getSettings()
  const cal = calUrl(settings.calLink)
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Book a call</span>
          <h1>Let’s find your biggest time-saver.</h1>
          <p className="lead">A free, 20-minute video call with one of the founders. Bring your most annoying task; leave with ideas, whether or not you work with us.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split" style={{ gridTemplateColumns: cal ? '1.4fr 1fr' : '1fr 1fr' }}>
          <div>
            {cal ? (
              <iframe className="cal-frame" src={`${cal}?embed=true&layout=month_view&theme=light&brandColor=%2310B981`} title="Book a call with Kazi" loading="lazy" />
            ) : (
              <div className="card">
                <h2 style={{ fontSize: '1.6rem' }}>Tell us a bit about your business</h2>
                <p className="muted">We will reply within one business day with times that suit you.</p>
                <ContactForm />
              </div>
            )}
          </div>
          <div>
            <h2 style={{ fontSize: '1.6rem' }}>What we cover</h2>
            <ul className="check-list" style={{ marginTop: 20 }}>
              <li>How calls, bookings and follow-up work in your business today</li>
              <li>The two or three tasks costing you the most time or revenue</li>
              <li>What automation would look like, in plain English</li>
              <li>Next steps, only if it makes sense for you</li>
            </ul>
            {cal ? (
              <div className="card" style={{ marginTop: 32 }}>
                <h3>Prefer to write?</h3>
                <ContactForm />
              </div>
            ) : (
              <p className="muted" style={{ marginTop: 32 }}>
                Not ready to talk? <Link href="/assessment" className="text-link">Get your free automation plan</Link> in three minutes instead.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
