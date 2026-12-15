import Link from 'next/link'
import { getIndustries, getSettings } from '@/lib/payload'
import { ContactForm } from './ContactForm'
import { LogoMark } from './Logo'

export async function Footer() {
  const [settings, industries] = await Promise.all([getSettings(), getIndustries()])
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" aria-label="Kazi home">
              <LogoMark />
              <span className="logo-word">
                kazi<span>.ai</span>
              </span>
            </Link>
            <p style={{ marginTop: 16 }}>{settings.footerBlurb}</p>
            <p className="footer-tagline">Consider it done.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/how-it-works">How it works</Link></li>
              <li><Link href="/solutions">Solutions</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/assessment">Free assessment</Link></li>
              <li><Link href="/book">Book a call</Link></li>
            </ul>
          </div>
          <div>
            <h4>Industries</h4>
            <ul>
              {industries.slice(0, 6).map((i) => (
                <li key={i.id}>
                  <Link href={`/industries/${i.slug}`}>{i.name}</Link>
                </li>
              ))}
              <li><Link href="/industries">All industries</Link></li>
            </ul>
          </div>
          <div className="footer-form">
            <h4>Send us a note</h4>
            <ContactForm compact />
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Kazi · {settings.location || 'Colorado'}
            {settings.contactEmail ? (
              <>
                {' · '}
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </>
            ) : null}
            {settings.phone ? ` · ${settings.phone}` : ''}
          </span>
          <span>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
