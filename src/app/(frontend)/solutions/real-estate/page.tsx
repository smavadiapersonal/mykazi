import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { Faq } from '@/components/Faq'
import { Icon } from '@/components/Icon'
import { PropertyAnswers } from '@/components/PropertyAnswers'
import { RealEstateDay } from '@/components/RealEstateDay'
import {
  AGENT_CAPABILITIES,
  ANSWERS,
  CAPABILITIES,
  PRINCIPLES,
  REAL_ESTATE_FAQS,
  REAL_ESTATE_PATH,
  RECORDS,
  REVIEW_ITEMS,
  SOURCES,
  STEPS,
  TIMELINE,
} from '@/lib/real-estate'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'AI for real estate agents, landlords and property managers',
  description:
    'Kazi answers leads and books showings for agents, and tracks rent, leases, deposits and vacancies for landlords and property managers.',
  alternates: { canonical: REAL_ESTATE_PATH },
}

export default function RealEstateSolutionPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="breadcrumb">
              <Link href="/solutions">Solutions</Link> / Real estate
            </p>
            <h1>Every lead, lease and deadline, handled.</h1>
            <p className="lead">
              Kazi gives agents, landlords and property managers an AI assistant that replies to every inquiry, books showings, and keeps track of
              rent and leases. You spend the time closing deals and growing your portfolio.
            </p>
            <div className="btn-row">
              <Link href="/assessment?industry=Real%20estate" className="btn btn-primary">
                Get your free automation plan
              </Link>
              <Link href="/book" className="btn btn-outline">
                Book a free 20-minute call
              </Link>
            </div>
          </div>
          <RealEstateDay />
        </div>
      </section>

      <nav className="audience-nav" aria-label="Jump to your kind of real estate">
        <div className="container">
          <a href="#agents">For agents</a>
          <a href="#rentals">For landlords and property managers</a>
        </div>
      </nav>

      <section className="section anchor" id="agents">
        <div className="container">
          <div className="split split-center">
            <div>
              <span className="eyebrow">For agents</span>
              <h2>Be the first to reply, even at 9:42 PM.</h2>
              <p className="lead">
                Buyers often message several agents at once. Kazi answers each one right away, finds out what they are looking for, and puts the
                showing on your calendar.
              </p>
              <Link href="/industries/real-estate" className="text-link">
                See an agent’s day before and after Kazi
              </Link>
            </div>
            <div className="mock" role="group" aria-label="Example: a late-evening buyer inquiry answered and booked by Kazi">
              <div className="mock-top">
                <span>New inquiry · 9:42 PM</span>
                <span>Example</span>
              </div>
              <p className="bubble-label">Buyer</p>
              <div className="bubble them">Is 18 Birch Lane still available? We’d love to see it this weekend.</div>
              <p className="bubble-label right">Kazi, for your team</p>
              <div className="bubble kazi">It is! Saturday at 11:00 AM or 2:30 PM are open. Which works better for you?</div>
              <p className="bubble-label">Buyer</p>
              <div className="bubble them">11 is perfect.</div>
              <div className="booked-card">
                <span className="check">
                  <Icon name="calendar" size={20} />
                </span>
                <div>
                  <strong>Showing booked, Sat 11:00 AM</strong>
                  <small>Added to your calendar · Summary sent to you</small>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-4 after-split">
            {AGENT_CAPABILITIES.map((c) => (
              <div key={c.title}>
                <span className="icon-tile">
                  <Icon name={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p className="muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist anchor" id="rentals">
        <div className="container split">
          <div>
            <span className="eyebrow">For landlords and property managers</span>
            <h2>One clear picture of every property.</h2>
            <p className="lead">
              Rent lives in a spreadsheet, leases in a folder and costs in your accounting. Deadlines slip through the gaps. Kazi reads them all and
              keeps one up-to-date view.
            </p>
            <div className="tags">
              {SOURCES.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="card">
            <p className="example-label">Example portfolio</p>
            <ul className="records">
              {RECORDS.map((r) => (
                <li key={r.label}>
                  <Icon name={r.icon} size={20} />
                  <span>{r.label}</span>
                  <b>{r.value}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Ask about your properties like you would ask a colleague.</h2>
            <p className="lead">Pick a question to see the kind of answer you get.</p>
          </div>
          <PropertyAnswers answers={ANSWERS} />
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <h2>What Kazi keeps track of in your rentals.</h2>
          </div>
          <div className="grid grid-3">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="card">
                <span className="icon-tile">
                  <Icon name={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p className="muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Two jobs you can hand over first.</h2>
            <p className="lead">Most property teams feel these every month, so they are a good place to start.</p>
          </div>
          <div className="grid grid-2">
            <div className="card job">
              <h3>Rent follow-up</h3>
              <p className="muted">Kazi checks who has paid, works out who is late and by how much, and writes a polite reminder for each one.</p>
              <div className="job-demo">
                <p className="example-label">Example draft · Harbor Street 11</p>
                <p>
                  Hi, a quick note that March rent of $1,600 for Harbor Street 11 has not reached us yet. If you have already sent it, thank you. If
                  not, could you let us know when to expect it?
                </p>
                <div className="tags">
                  <span className="tag tag-green">Approve</span>
                  <span className="tag">Edit</span>
                </div>
              </div>
            </div>
            <div className="card job">
              <h3>Lease renewals</h3>
              <p className="muted">
                Kazi looks 90 days ahead, works out the notice deadline for each lease, and drafts the renewal message before the date passes.
              </p>
              <div className="job-demo">
                <p className="example-label">Example · next 90 days</p>
                <ol className="timeline">
                  {TIMELINE.map((t) => (
                    <li key={t.unit}>
                      <b>{t.unit}</b>
                      <span>
                        Notice by {t.notice} · {t.event}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container split">
          <div>
            <h2>A monthly review you don’t have to put together.</h2>
            <p className="lead">On the day you choose, Kazi sends one summary of the whole portfolio, with the items that need a decision at the top.</p>
          </div>
          <ul className="check-list">
            {REVIEW_ITEMS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <div className="section-head">
            <h2>An assistant that checks with you first.</h2>
          </div>
          <div className="grid grid-3">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="pillar">
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How it works.</h2>
            <p className="lead">We set it up with you and keep it running. Nobody on your team has to learn a new system.</p>
          </div>
          <div className="steps steps-5">
            {STEPS.map((s) => (
              <div key={s.title} className="step">
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head center">
            <h2>Real estate questions.</h2>
          </div>
          <Faq items={REAL_ESTATE_FAQS} />
        </div>
      </section>

      <Closing line="Tell us which real estate task eats your week." />
    </>
  )
}
