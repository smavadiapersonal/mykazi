import type { Metadata } from 'next'
import Link from 'next/link'
import { Closing } from '@/components/Closing'
import { getAbout } from '@/lib/payload'
import { founderPhoto } from '@/seed/copy'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet the founders of Kazi, who help small businesses hand their most repetitive work to AI assistants.',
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
              const upload = typeof p.photo === 'object' && p.photo?.url ? p.photo : null
              const src = upload?.url || founderPhoto(p.name)
              return (
                <div key={p.id} className="card person">
                  <div className="avatar">{src ? <img src={src} alt={upload?.alt || p.name} /> : initials(p.name)}</div>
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
            <span className="eyebrow">Working together</span>
            <h2>Start with a 20-minute call.</h2>
          </div>
          <div>
            <p className="lead">
              Tell us where the repetitive work piles up. You will talk to the founders who would build your assistants, and we will tell you plainly what is worth automating and what is not.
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
