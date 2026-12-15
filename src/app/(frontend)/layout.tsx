import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Link from 'next/link'
import React from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { siteUrl } from '@/lib/payload'
import './styles.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-space-grotesk', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kazi | AI automation for small businesses in Colorado',
    template: '%s | Kazi',
  },
  description:
    'Kazi sets up AI that answers calls, books appointments, sends reminders and follows up with leads for salons, dental and medical offices, real estate teams and other small businesses.',
  icons: { icon: '/favicon.svg' },
  openGraph: { siteName: 'Kazi', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#0E1424' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Kazi',
    alternateName: 'kazi.ai',
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    slogan: 'Consider it done.',
    description: 'AI automation for small businesses: AI receptionists, booking and reminders, lead follow-up and more.',
    areaServed: [{ '@type': 'State', name: 'Colorado' }, { '@type': 'Country', name: 'United States' }],
    address: { '@type': 'PostalAddress', addressRegion: 'CO', addressCountry: 'US' },
  }
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="mobile-cta">
          <Link href="/assessment" className="btn btn-primary">
            Free plan
          </Link>
          <Link href="/book" className="btn btn-dark">
            Book a call
          </Link>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </body>
    </html>
  )
}
