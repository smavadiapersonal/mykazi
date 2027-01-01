import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { Icon } from '@/components/Icon'
import { getSolutions } from '@/lib/payload'
import { AUDIENCES, REAL_ESTATE_PATH } from '@/lib/real-estate'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'AI receptionist, booking and reminders, instant lead follow-up, intake, reviews, invoicing and real estate, set up and maintained by Kazi.',
}

export default async function SolutionsPage() {
  const solutions = await getSolutions()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Solutions</span>
          <h1>What Kazi can take off your plate.</h1>
          <p className="lead">Start with one automation or connect several. Each one works inside the tools you already use.</p>
          <div className="tags" style={{ marginTop: 28 }}>
            {solutions.map((s) => (
              <a key={s.id} href={`#${s.slug}`} className="tag" style={{ textDecoration: 'none' }}>
                {s.title}
              </a>
            ))}
            <a href="#real-estate" className="tag tag-green" style={{ textDecoration: 'none' }}>
              Real estate
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {solutions.map((s) => (
            <article key={s.id} id={s.slug} className="solution">
              <div>
                <span className="icon-tile">
                  <Icon name={s.icon} />
                </span>
                <h2 style={{ fontSize: '1.8rem' }}>{s.title}</h2>
                <p className="muted">{s.summary}</p>
              </div>
              <dl>
                <div>
                  <dt>The problem</dt>
                  <dd>{s.problem}</dd>
                </div>
                <div>
                  <dt>What Kazi does</dt>
                  <dd>{s.whatKaziDoes}</dd>
                </div>
                {s.example ? (
                  <div>
                    <dt>For example</dt>
                    <dd className="example">{s.example}</dd>
                  </div>
                ) : null}
                {s.tools ? (
                  <div>
                    <dt>Works with</dt>
                    <dd className="tags">
                      {s.tools.split(',').map((t) => (
                        <span key={t} className="tag">
                          {t.trim()}
                        </span>
                      ))}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </article>
          ))}
          <p className="muted" style={{ marginTop: 32 }}>
            Don’t see what you need? Most repetitive tasks can be automated. <Link href="/book" className="text-link">Tell us about yours</Link>.
          </p>
        </div>
      </section>

      <section className="section bg-mist industry-solution" id="real-estate">
        <div className="container">
          <div className="section-head">
            <span className="icon-tile">
              <Icon name="home" />
            </span>
            <h2>Real estate</h2>
            <p className="lead">AI assistants for agents, landlords and property managers, whether you sell homes, rent them out or do both.</p>
          </div>
          <div className="grid grid-2">
            {AUDIENCES.map((a) => (
              <Link key={a.anchor} href={`${REAL_ESTATE_PATH}#${a.anchor}`} className="card card-link">
                <h3>{a.title}</h3>
                <ul className="check-list">
                  {a.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <span className="more">See how it works →</span>
              </Link>
            ))}
          </div>
          <Link href={REAL_ESTATE_PATH} className="btn btn-primary">
            See Kazi for real estate
          </Link>
        </div>
      </section>
      <Closing />
    </>
  )
}
