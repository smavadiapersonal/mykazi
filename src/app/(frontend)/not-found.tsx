import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center' }}>
        <span className="eyebrow">404</span>
        <h1>We couldn’t find that page.</h1>
        <p className="lead" style={{ margin: '0 auto 32px' }}>
          It may have moved. Try the home page, or get your free automation plan.
        </p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link href="/" className="btn btn-dark">
            Go home
          </Link>
          <Link href="/assessment" className="btn btn-primary">
            Free assessment
          </Link>
        </div>
      </div>
    </section>
  )
}
