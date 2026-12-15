import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'

export const metadata: Metadata = {
  title: 'How it works',
  description: 'From a free 20-minute call to automations running in your business, usually within one to three weeks. Here is exactly what Kazi does and what you do.',
}

const steps = [
  { when: 'Day 1', title: 'Free 20-minute call', body: 'We learn how your business runs: who answers the phone, how bookings work, where follow-up slips. You leave with ideas, whether or not you work with us.' },
  { when: 'Within 48 hours', title: 'Audit and proposal', body: 'We map the two or three automations that would save the most time or recover the most revenue, with a fixed quote. No prices until we understand your business.' },
  { when: 'Weeks 1 to 3', title: 'Build, test, go live', body: 'We set everything up on accounts you own, write the scripts in your voice, and test with your team before any customer sees it.' },
  { when: 'Every month', title: 'Care and reporting', body: 'We watch how it performs, tune it, and send a short monthly report: calls answered, bookings made, hours saved.' },
]

const duties = [
  ['A 20-minute call, then a 45-minute working session', 'The audit, the plan and the quote'],
  ['Give us access to the tools we connect to', 'All setup, integration and testing'],
  ['Review scripts and messages before launch', 'Writing scripts and messages in your voice'],
  ['Approve anything sensitive the AI flags', 'Monitoring, fixes and monthly tuning'],
]

export default function HowItWorks() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h1>From first call to “consider it done.”</h1>
          <p className="lead">Most single automations are live in one to two weeks. You spend a couple of hours with us; we handle the rest.</p>
          <div className="btn-row">
            <Link href="/book" className="btn btn-primary">
              Book a free 20-minute call
            </Link>
            <Link href="/assessment" className="btn btn-outline">
              Get your free automation plan
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-4 steps">
            {steps.map((s) => (
              <div className="step" key={s.title}>
                <p className="when">{s.when}</p>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container split">
          <div>
            <span className="eyebrow">Who does what</span>
            <h2>You run the business. We run the automation.</h2>
            <p className="lead">Every build is quoted after the audit, based on what you need. There are no long contracts.</p>
          </div>
          <table className="duty-table">
            <thead>
              <tr>
                <th scope="col">You</th>
                <th scope="col">Kazi</th>
              </tr>
            </thead>
            <tbody>
              {duties.map(([you, us]) => (
                <tr key={you}>
                  <td>{you}</td>
                  <td>{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">People stay in charge</span>
            <h2>AI handles the routine. Your team handles what matters.</h2>
          </div>
          <ul className="check-list">
            <li>Anything unusual, sensitive or clinical is handed to a person, with a summary so nobody has to start over.</li>
            <li>Messages that commit you to something, like a refund or a discount, wait for your approval.</li>
            <li>Callers can ask for a person at any time.</li>
            <li>You can see every conversation, and switch any automation off with one click.</li>
            <li>Everything runs on accounts your business owns, so you are never locked in.</li>
          </ul>
        </div>
      </section>

      <Closing />
    </>
  )
}
