import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Closing } from '@/components/Closing'
import { Icon } from '@/components/Icon'
import { getIndustries, getIndustry } from '@/lib/payload'
import { REAL_ESTATE_PATH } from '@/lib/real-estate'

export const revalidate = 300
export const dynamicParams = true

export async function generateStaticParams() {
  const industries = await getIndustries()
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const industry = await getIndustry((await params).slug)
  if (!industry) return {}
  return {
    title: industry.seoTitle || `AI automation for ${industry.name.toLowerCase()}`,
    description: industry.seoDescription || industry.subhead,
  }
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const industry = await getIndustry((await params).slug)
  if (!industry) notFound()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/industries">Industries</Link> / {industry.name}
          </p>
          <span className="eyebrow">
            <Icon name={industry.icon} size={18} /> {industry.name}
          </span>
          <h1>{industry.headline}</h1>
          <p className="lead">{industry.subhead}</p>
          <div className="btn-row">
            <Link href={`/assessment?industry=${encodeURIComponent(industry.name)}`} className="btn btn-primary">
              Get your free automation plan
            </Link>
            <Link href="/book" className="btn btn-outline">
              Book a free 20-minute call
            </Link>
          </div>
        </div>
      </section>

      {industry.before?.length || industry.after?.length ? (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">A day in the life</span>
              <h2>Before and after Kazi.</h2>
            </div>
            <div className="grid grid-2">
              <div className="card">
                <h3>Without Kazi</h3>
                <ul className="check-list x-list" style={{ marginTop: 16 }}>
                  {(industry.before || []).map((b) => (
                    <li key={b.id}>{b.item}</li>
                  ))}
                </ul>
              </div>
              <div className="card" style={{ borderColor: 'var(--green)' }}>
                <h3>With Kazi</h3>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  {(industry.after || []).map((b) => (
                    <li key={b.id}>{b.item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {industry.workflows?.length ? (
        <section className="section bg-mist">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">What we automate</span>
              <h2>Workflows built for {industry.name.toLowerCase()}.</h2>
            </div>
            <div className="grid grid-2">
              {industry.workflows.map((w) => (
                <div key={w.id} className="card">
                  <h3>{w.title}</h3>
                  <p className="muted">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {industry.slug === 'real-estate' ? (
        <section className="section-sm" style={{ paddingBottom: 0 }}>
          <div className="container">
            <Link href={REAL_ESTATE_PATH} className="card card-link">
              <h2 style={{ fontSize: '1.4rem' }}>Agents, landlords and property managers</h2>
              <p className="muted">See everything Kazi does for real estate, from lead replies and showings to rent, leases, deposits and vacancies.</p>
              <span className="more">See the full real estate solution →</span>
            </Link>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Works with your tools</span>
            <h2>No new software to learn.</h2>
            <p className="lead">Kazi connects to the systems you already run on. If yours is not listed, ask; most tools can connect.</p>
          </div>
          <div>
            {industry.tools ? (
              <div className="tags">
                {industry.tools.split(',').map((t) => (
                  <span key={t} className="tag">
                    {t.trim()}
                  </span>
                ))}
              </div>
            ) : null}
            {industry.complianceNote ? (
              <div className="card" style={{ marginTop: 24 }}>
                <h3>Privacy and compliance</h3>
                <p className="muted">{industry.complianceNote}</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <Closing />
    </>
  )
}
