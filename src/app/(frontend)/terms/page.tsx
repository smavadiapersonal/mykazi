import type { Metadata } from 'next'
import { getSettings } from '@/lib/payload'

export const metadata: Metadata = { title: 'Terms of use', description: 'Terms for using the Kazi website.' }
export const revalidate = 3600

export default async function TermsPage() {
  const { contactEmail } = await getSettings()
  return (
    <section className="section">
      <div className="container prose">
        <span className="eyebrow">Legal</span>
        <h1>Terms of use</h1>
        <p className="muted">Last updated: December 2026</p>
        <p>These terms cover your use of this website. Client projects are governed by a separate written agreement.</p>
        <h2>Using this site</h2>
        <p>You may use this site to learn about Kazi and to contact us. Please do not misuse it, attempt to break its security, or submit false information.</p>
        <h2>Estimates are estimates</h2>
        <p>The free assessment gives rough estimates of time and revenue based on your answers and general assumptions. They are not a guarantee of results.</p>
        <h2>Content</h2>
        <p>The text, design and logo on this site belong to Kazi. Product names of other companies belong to their owners and are mentioned only to describe compatibility.</p>
        <h2>No warranty</h2>
        <p>This site is provided “as is.” To the extent the law allows, Kazi is not liable for any loss arising from your use of the site.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of Colorado.</p>
        <h2>Contact</h2>
        <p>
          <a href={`mailto:${contactEmail || 'hello@mykazi.ai'}`}>{contactEmail || 'hello@mykazi.ai'}</a>
        </p>
      </div>
    </section>
  )
}
