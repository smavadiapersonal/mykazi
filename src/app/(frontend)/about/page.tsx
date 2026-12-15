import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getAbout } from '@/lib/payload'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'About',
  description: 'Kazi is a Colorado-based team that helps small businesses automate their most repetitive work with AI.',
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default async function AboutPage() {
  const about = await getAbout()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Kazi</span>
          <h1>{about.headline}</h1>
          <p className="lead">{about.story}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The team</span>
            <h2>You work with the founders.</h2>
          </div>
          <div className="grid grid-2">
            {(about.partners || []).map((p) => {
              const photo = typeof p.photo === 'object' && p.photo ? p.photo : null
              return (
                <div key={p.id} className="card person">
                  <div className="avatar">{photo?.url ? <img src={photo.url} alt={photo.alt || p.name} /> : initials(p.name)}</div>
                  <div>
                    <h3>{p.name}</h3>
                    {p.role ? <p className="role">{p.role}</p> : null}
                    {p.bio ? <p className="muted">{p.bio}</p> : null}
                    {p.linkedin ? (
                      <a href={p.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container split">
          <div>
            <span className="eyebrow">The name</span>
            <h2>Kazi means “work.”</h2>
            <p className="lead">{about.nameMeaning}</p>
          </div>
          <div className="grid" style={{ gap: 16 }}>
            {(about.principles || []).map((p) => (
              <div key={p.id} className="card">
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Where we work</span>
            <h2>Colorado-based. Happy to help anywhere.</h2>
          </div>
          <div>
            <p className="lead">
              We are based in Colorado and love meeting local business owners in person along the Front Range. Almost everything we build works remotely, so we take on clients across the US.
            </p>
            <Link href="/book" className="btn btn-primary">
              Book a free 20-minute call
            </Link>
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
