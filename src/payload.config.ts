import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Industries } from './collections/Industries'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Solutions } from './collections/Solutions'
import { Users } from './collections/Users'
import { AboutPage } from './globals/AboutPage'
import { Assessment } from './globals/Assessment'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'
import { seedIfEmpty } from './seed'
import { updateCopy } from './seed/copy'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Vercel's Neon integration may add a custom prefix (e.g. STORAGE_DATABASE_URL), so accept any of these.
const databaseUrl =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  Object.entries(process.env).find(([k, v]) => /(_DATABASE_URL|_POSTGRES_URL)$/.test(k) && v)?.[1] ||
  ''
if (!databaseUrl) {
  console.error('[kazi] No database connection string found. Set DATABASE_URL (or connect Neon in Vercel > Storage).')
}

const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    avatar: 'default',
    meta: {
      titleSuffix: ' · Kazi admin',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo#Logo',
        Icon: '/components/admin/Logo#Icon',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Leads, Industries, Solutions, Media, Users],
  globals: [HomePage, AboutPage, Assessment, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
    },
    prodMigrations: migrations,
  }),
  email: smtpConfigured
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM || 'hello@mykazi.ai',
        defaultFromName: 'Kazi',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
  onInit: async (payload) => {
    await seedIfEmpty(payload)
    await updateCopy(payload)
  },
})
