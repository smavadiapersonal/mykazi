import type { Metadata } from 'next'
import { getSettings } from '@/lib/payload'

export const metadata: Metadata = { title: 'Privacy policy', description: 'How Kazi collects, uses and protects information.' }
export const revalidate = 3600

export default async function PrivacyPage() {
  const { contactEmail } = await getSettings()
  return (
    <section className="section">
      <div className="container prose">
        <span className="eyebrow">Legal</span>
        <h1>Privacy policy</h1>
        <p className="muted">Last updated: December 2026</p>
        <p>Kazi (“we”, “us”) provides AI automation services to small businesses. This policy explains what we collect through this website and through the services we run for clients, and how we use it.</p>
        <h2>What we collect on this website</h2>
        <ul>
          <li><strong>Information you give us</strong> through the assessment, contact form or booking: your name, business name, email, phone, city, and your answers.</li>
          <li><strong>Basic usage data</strong> such as pages visited and the device and browser used, collected in aggregate to improve the site.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To send you the results you asked for and to reply to your inquiry.</li>
          <li>To follow up about our services. You can opt out at any time by replying or emailing us.</li>
          <li>To improve this website and our services.</li>
        </ul>
        <p>We do not sell your information or share it with third parties for their own marketing.</p>
        <h2>Services we run for clients</h2>
        <p>When we automate calls, messages or forms for a client business, we act on that business’s behalf. Their customers’ information stays in systems the client owns, is used only to provide the service, and is not used to train AI models. Calls handled by an AI receptionist may be recorded and transcribed so the business can review them; callers are told when this happens where the law requires it.</p>
        <p>For healthcare clients we only use vendors that will sign a HIPAA business associate agreement, and we sign one with the client.</p>
        <h2>Service providers</h2>
        <p>We use trusted providers to run this website and our services, such as hosting, email, scheduling and AI providers. They may process information only to provide their service to us.</p>
        <h2>Keeping information safe</h2>
        <p>We use encryption in transit, access controls and the security features of our providers. No system is perfectly secure, but we work to protect your information and limit who can see it.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete the information we hold about you. Colorado residents have rights under the Colorado Privacy Act where it applies.</p>
        <h2>Contact</h2>
        <p>
          Questions or requests: <a href={`mailto:${contactEmail || 'hello@mykazi.ai'}`}>{contactEmail || 'hello@mykazi.ai'}</a>.
        </p>
      </div>
    </section>
  )
}
