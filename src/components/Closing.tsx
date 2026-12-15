import Link from 'next/link'

export function Closing({ line = 'Tell us your most repetitive task.' }: { line?: string | null }) {
  return (
    <section className="section bg-ink closing">
      <div className="container">
        <h2>{line}</h2>
        <p className="tagline">Consider it done.</p>
        <div className="btn-row">
          <Link href="/assessment" className="btn btn-primary">
            Get your free automation plan
          </Link>
          <Link href="/book" className="btn btn-outline">
            Book a free 20-minute call
          </Link>
        </div>
      </div>
    </section>
  )
}
