# mykazi.ai

Marketing website and partner admin for **Kazi (kazi.ai)**. Consider it done.

Built with Next.js and Payload CMS on Postgres. The public site and the admin (`/admin`) run in one app.

## What's in it

| Page | Path |
|---|---|
| Home | `/` |
| How it works | `/how-it-works` |
| Solutions | `/solutions` |
| Real estate solution (copy in `src/lib/real-estate.ts`, not in the admin) | `/solutions/real-estate` |
| Industries index and one page per industry | `/industries`, `/industries/<slug>` |
| Free automation assessment (main lead capture) | `/assessment` |
| About | `/about` |
| Book a call (Cal.com embed, or contact form) | `/book` |
| Privacy, Terms | `/privacy`, `/terms` |
| Partner admin | `/admin` |

**Admin** (partners only, no client logins):

- **Leads**: every assessment, contact form and Cal.com booking, with answers, a hot/warm/cold score, status and notes.
- **Industries** and **Automations**: add or edit industry pages and the automations shown on the site and recommended by the assessment.
- **Pages**: Home, About and Assessment copy, FAQs, partner bios and photos.
- **Site settings**: contact email, phone, Cal.com link.

On first start against an empty database the site creates its tables and seeds the four starting industries and eight automations.

## Run locally

```bash
cp .env.example .env    # fill in DATABASE_URL and PAYLOAD_SECRET at least
pnpm install
pnpm dev                # http://localhost:3000, admin at /admin
```

The first visit to `/admin` asks you to create the first partner account.

## Deploy to Vercel

1. Import this repo in Vercel (framework: Next.js).
2. Storage tab: add a **Neon Postgres** database and a **Blob** store. They add `POSTGRES_URL` and `BLOB_READ_WRITE_TOKEN`.
3. Add the other variables from `.env.example` (`PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL=https://mykazi.ai`, SMTP and `LEAD_ALERT_EMAILS`).
4. Deploy. Database migrations run automatically on start.
5. Open `https://<project>.vercel.app/admin`, create both partner accounts, then fill in Site settings and the About page.

Vercel's terms require the Pro plan (about $20 a month) for a commercial site.

## Connect mykazi.ai (GoDaddy)

1. In Vercel: Project → Settings → Domains → add `mykazi.ai` and `www.mykazi.ai` (redirect www to the bare domain).
2. In GoDaddy: My Products → mykazi.ai → DNS. Remove the "Parked" A record, then add exactly the A record (`@`) and CNAME (`www`) values Vercel shows.
3. Wait for Vercel to show "Valid configuration"; HTTPS is issued automatically.

## After launch

- Cal.com: set your event link in Site settings (e.g. `kazi/discovery-call`). For bookings to show in Leads, add a webhook in Cal.com to `https://mykazi.ai/webhooks/cal` for "Booking created" with the same secret as `CAL_WEBHOOK_SECRET`.
- Google Search Console: add the domain and submit `https://mykazi.ai/sitemap.xml`.
- Google Business Profile for local search.

## Schema changes

After changing collections or globals: `pnpm payload migrate:create <name>` and commit the file in `src/migrations`.
