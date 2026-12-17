'use client'

import { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/(frontend)/actions'

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { ok: false })

  if (state.ok)
    return (
      <div className="form-success" role="status">
        <strong>Thanks, we got your message.</strong>
        <p style={{ margin: '4px 0 0' }}>One of the partners will reply within one business day.</p>
      </div>
    )

  return (
    <form action={action} className="form" noValidate={false}>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {compact ? (
        <>
          <input className="input" name="name" placeholder="Your name" aria-label="Your name" required autoComplete="name" />
          <input className="input" name="email" type="email" placeholder="Email" aria-label="Email" required autoComplete="email" />
          <input className="input" name="phone" type="tel" placeholder="Phone" aria-label="Phone" required autoComplete="tel" minLength={10} />
          <textarea className="textarea" name="message" placeholder="What would you like off your plate?" aria-label="Message" />
        </>
      ) : (
        <>
          <div className="form-row">
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" className="input" name="name" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="cf-business">Business</label>
              <input id="cf-business" className="input" name="business" autoComplete="organization" />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" className="input" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="cf-phone">Phone</label>
              <input id="cf-phone" className="input" name="phone" type="tel" required autoComplete="tel" minLength={10} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="cf-message">What would you like off your plate?</label>
            <textarea id="cf-message" className="textarea" name="message" />
          </div>
        </>
      )}
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <div>
        <button className={`btn btn-primary${compact ? ' btn-sm' : ''}`} type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Send message'}
        </button>
      </div>
      {!compact ? <p className="fine-print">We reply within one business day. We never share your details.</p> : null}
    </form>
  )
}
