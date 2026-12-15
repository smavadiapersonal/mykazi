const esc = (s: unknown) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const wrap = (body: string) => `<!doctype html><html><body style="margin:0;background:#F4F6F8;font-family:Inter,Arial,sans-serif;color:#0E1424">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;padding:32px">
<tr><td style="font-size:22px;font-weight:700;padding-bottom:16px">kazi<span style="color:#10B981">.ai</span></td></tr>
<tr><td style="font-size:15px;line-height:1.6">${body}</td></tr>
<tr><td style="padding-top:24px;font-size:13px;color:#5B6475">Consider it done.</td></tr>
</table></td></tr></table></body></html>`

type LeadLike = Record<string, any>

export function leadAlertEmail(doc: LeadLike) {
  const label = doc.source === 'assessment' ? 'assessment' : doc.source === 'booking' ? 'booked call' : 'contact form'
  const score = doc.score ? ` (${String(doc.score).toUpperCase()})` : ''
  const rows: [string, unknown][] = [
    ['Name', doc.name],
    ['Business', doc.businessName],
    ['Email', doc.email],
    ['Phone', doc.phone],
    ['City', doc.city],
    ['Industry', doc.industry],
    ['Team size', doc.teamSize],
    ['Message', doc.message],
    ['Tasks', doc.assessment?.tasks],
    ['Recommended', doc.assessment?.recommended],
    ['Timing', doc.assessment?.timing],
  ]
  const table = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#5B6475;padding:4px 12px 4px 0;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`)
    .join('')
  const base = process.env.NEXT_PUBLIC_SERVER_URL || ''
  return {
    subject: `New Kazi lead${score}: ${doc.name}${doc.businessName ? `, ${doc.businessName}` : ''} via ${label}`,
    html: wrap(`<p>A new lead came in through the ${label}.</p><table>${table}</table>
<p style="padding-top:16px"><a href="${base}/admin/collections/leads/${doc.id}" style="color:#047857;font-weight:600">Open in the admin</a></p>`),
  }
}

export function planEmail(opts: {
  name: string
  recommendations: { title: string; summary: string }[]
  estHoursSaved: number
  estRevenue: number
  bookUrl: string
}) {
  const recs = opts.recommendations
    .map((r, i) => `<p style="margin:12px 0"><strong>${i + 1}. ${esc(r.title)}</strong><br>${esc(r.summary)}</p>`)
    .join('')
  const money = opts.estRevenue > 0 ? ` and about <strong>$${opts.estRevenue.toLocaleString('en-US')}</strong> a month in recovered bookings` : ''
  return {
    subject: 'Your Kazi automation plan',
    html: wrap(`<p>Hi ${esc(opts.name.split(' ')[0])},</p>
<p>Thanks for taking the Kazi assessment. Based on your answers, these are the three automations that would help most:</p>
${recs}
<p>Together they could save your team about <strong>${opts.estHoursSaved} hours a month</strong>${money}. These are estimates; we can check them against your real numbers on a short call.</p>
<p style="padding-top:8px"><a href="${opts.bookUrl}" style="display:inline-block;background:#10B981;color:#0E1424;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:10px">Book a free 20-minute call</a></p>`),
  }
}
