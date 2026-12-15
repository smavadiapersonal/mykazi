import crypto from 'crypto'
import { getPayloadClient } from '@/lib/payload'

/**
 * Cal.com webhook: Settings > Developer > Webhooks in Cal.com, URL https://mykazi.ai/webhooks/cal,
 * event "Booking created", secret = CAL_WEBHOOK_SECRET. New bookings show up as leads in the admin.
 */
export async function POST(req: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET
  const raw = await req.text()
  if (!secret) return new Response('Webhook not configured', { status: 503 })

  const sig = req.headers.get('x-cal-signature-256') || ''
  const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex')
  const ok = sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  if (!ok) return new Response('Invalid signature', { status: 401 })

  let body: any
  try {
    body = JSON.parse(raw)
  } catch {
    return new Response('Bad JSON', { status: 400 })
  }
  if (body.triggerEvent !== 'BOOKING_CREATED') return Response.json({ ignored: true })

  const p = body.payload || {}
  const attendee = p.attendees?.[0] || {}
  const email = String(attendee.email || p.responses?.email?.value || '').toLowerCase()
  if (!email) return Response.json({ ignored: 'no email' })
  const name = String(attendee.name || p.responses?.name?.value || email)
  const notes = String(p.responses?.notes?.value || p.additionalNotes || '')

  const payload = await getPayloadClient()
  const existing = await payload.find({ collection: 'leads', where: { email: { equals: email } }, sort: '-createdAt', limit: 1, overrideAccess: true })

  if (existing.docs[0]) {
    const lead = existing.docs[0]
    await payload.update({
      collection: 'leads',
      id: lead.id,
      overrideAccess: true,
      data: {
        status: 'booked',
        bookingTime: p.startTime,
        notes: [...(lead.notes || []), { text: `Booked a call via Cal.com for ${p.startTime}.${notes ? ` Notes: ${notes}` : ''}`, date: new Date().toISOString() }],
      },
    })
  } else {
    await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: { source: 'booking', status: 'booked', name, email, bookingTime: p.startTime, message: notes },
    })
  }
  return Response.json({ ok: true })
}
