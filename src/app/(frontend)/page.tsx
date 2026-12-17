import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { Faq } from '@/components/Faq'
import { Icon } from '@/components/Icon'
import { getHome, getIndustries, getSolutions } from '@/lib/payload'

export const revalidate = 300

const NAME_POINTS = [
  {
    icon: 'check',
    title: 'A business that runs more efficiently',
    body: 'Calls, bookings, reminders and follow-ups happen on their own, without extra hires, late nights or things slipping through the cracks.',
  },
  {
    icon: 'chart',
    title: 'More sales from the customers you already attract',
    body: 'Every call gets answered and every lead gets a fast follow-up, so the people who are ready to buy actually do.',
  },
  {
    icon: 'sparkle',
    title: 'Your time back for growing the business',
    body: 'Owners spend less time on admin and more on customers, their team and the next opportunity.',
  },
]

export default async function HomePage() {
  const [home, solutions, industries] = await Promise.all([getHome(), getSolutions(), getIndustries()])
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (home.faqs || []).map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            {home.eyebrow ? <span className="eyebrow">{home.eyebrow}</span> : null}
            <h1>{home.headline}</h1>
            <p className="lead">{home.subhead}</p>
            <div className="btn-row">
              <Link href="/assessment" className="btn btn-primary">
                Get your free automation plan
              </Link>
              <Link href="/book" className="btn btn-outline">
                Book a free 20-minute call
              </Link>
            </div>
            <div className="hero-note">
              <span>
                <Icon name="check" size={18} /> 3-minute assessment
              </span>
              <span>
                <Icon name="check" size={18} /> Works with your current tools
              </span>
              <span>
                <Icon name="check" size={18} /> Set up and run for you
              </span>
            </div>
          </div>
          <div className="mock" aria-label="Example: an after-hours call answered and booked by Kazi" role="img">
            <div className="mock-top">
              <span>Incoming call · 7:42 PM</span>
              <span className="live-dot">Kazi answering</span>
            </div>
            <p className="bubble-label">Caller</p>
            <div className="bubble them">Hi, do you have anything Thursday morning for a cut and color?</div>
            <p className="bubble-label right">Kazi, for Aspen Salon</p>
            <div className="bubble kazi">Yes! Maya has 10:00 AM Thursday. Shall I book it and text you a confirmation?</div>
            <p className="bubble-label">Caller</p>
            <div className="bubble them">Perfect, thank you.</div>
            <div className="booked-card">
              <span className="check">
                <Icon name="calendar" size={20} />
              </span>
              <div>
                <strong>Booked: Cut and color, Thu 10:00 AM</strong>
                <small>Added to the calendar · Confirmation texted · Reminder set</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm bg-mist">
        <div className="container grid grid-3">
          {(home.problems || []).map((p) => (
            <div key={p.id} className="card">
              <h3>{p.title}</h3>
              <p className="muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="why-kazi">
        <div className="container split">
          <div>
            <span className="eyebrow">Why Kazi</span>
            <p className="name-word">
              Kazi
              <small>/ˈkɑː.zi/ · Swahili for “work”</small>
            </p>
            <h2>We named the company after what we take off your plate.</h2>
            <p className="lead">
              Every business runs on two kinds of work. There is the work that grows it: serving customers, closing sales, building your team and
              your reputation. And there is the work that just keeps it running: answering the same questions, confirming appointments, sending
              reminders, chasing every lead.
            </p>
            <p className="lead">
              Kazi’s AI assistants take on the second kind, reliably and around the clock, so you and your team can give your full attention to the
              first. You hand us the work. Consider it done.
            </p>
          </div>
          <div className="grid" style={{ gap: 16 }}>
            {NAME_POINTS.map((p) => (
              <div key={p.title} className="card">
                <span className="icon-tile">
                  <Icon name={p.icon} />
                </span>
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
            <span className="eyebrow">What Kazi automates</span>
            <h2>The repetitive work, handled.</h2>
            <p className="lead">We set up each automation inside the tools you already use, then keep it running.</p>
          </div>
          <div className="grid grid-3">
            {solutions.slice(0, 6).map((s) => (
              <Link key={s.id} href={`/solutions#${s.slug}`} className="card card-link">
                <span className="icon-tile">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p className="muted">{s.summary}</p>
                <span className="more">How it works →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Built for your business</span>
            <h2>Pick your industry.</h2>
            <p className="lead">We start where small teams feel the most pressure, and we work with any business that runs on calls, bookings and follow-up.</p>
          </div>
          <div className="grid grid-3">
            {industries.map((i) => (
              <Link key={i.id} href={`/industries/${i.slug}`} className="card card-link">
                <span className="icon-tile">
                  <Icon name={i.icon} />
                </span>
                <h3>{i.name}</h3>
                <p className="muted">{i.cardSummary}</p>
                <span className="more">See how it works →</span>
              </Link>
            ))}
            <Link href="/assessment" className="card card-link card-dark">
              <span className="icon-tile">
                <Icon name="sparkle" />
              </span>
              <h3>Any other business</h3>
              <p className="muted">Vet clinic, law office, contractor, studio? Tell us how your day runs and we will show you what to automate.</p>
              <span className="more">Take the free assessment →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What you get</span>
            <h2>Less admin. More of the work you love.</h2>
          </div>
          <div className="grid grid-3">
            {(home.pillars || []).map((p) => (
              <div key={p.id} className="pillar">
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-ink">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Three steps. We do the heavy lifting.</h2>
          </div>
          <div className="grid grid-3 steps">
            <div className="step">
              <h3>A free 20-minute call</h3>
              <p className="muted">Tell us how your day runs and where time leaks. No jargon, no pressure.</p>
            </div>
            <div className="step">
              <h3>We build it</h3>
              <p className="muted">Within 48 hours you get a plan and a quote. Most automations are live in one to two weeks.</p>
            </div>
            <div className="step">
              <h3>It runs, we maintain it</h3>
              <p className="muted">We monitor, tune and report back every month, so it keeps getting better.</p>
            </div>
          </div>
          <div className="btn-row" style={{ marginTop: 48 }}>
            <Link href="/how-it-works" className="btn btn-outline">
              See the full process
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band bg-mist">
            <div>
              <span className="eyebrow">Free assessment</span>
              <h2>Where is your team losing hours?</h2>
              <p className="lead">Answer eight quick questions and get the three automations that would save you the most time, with an estimate of what they are worth.</p>
              <Link href="/assessment" className="btn btn-primary">
                Start the 3-minute assessment
              </Link>
            </div>
            <div className="choice-preview" aria-label="First question: what kind of business do you run?">
              <p style={{ fontWeight: 600, margin: '0 0 4px' }}>What kind of business do you run?</p>
              {industries.slice(0, 4).map((i) => (
                <Link key={i.id} href={`/assessment?industry=${encodeURIComponent(i.name)}`}>
                  {i.name} <span aria-hidden="true">→</span>
                </Link>
              ))}
              <Link href="/assessment">
                Something else <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Questions</span>
            <h2>Straight answers.</h2>
          </div>
          <Faq items={home.faqs || []} />
        </div>
      </section>

      <Closing line={home.closingLine} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  )
}
