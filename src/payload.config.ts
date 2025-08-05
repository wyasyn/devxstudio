// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import ContactSubmissions from './collections/ContactSubmissions'
import { Categories } from './collections/Categories'
import Posts from './collections/Posts'
import Comments from './collections/Comments'
import { Tags } from './collections/Tags'
import Projects from './collections/Projects'
import { SiteSettings } from './collections/SiteSettings'
import { Pages } from './collections/Pages'
import { Services } from './collections/Services'
import { Skills } from './collections/Skills'
import { ContactInfo } from './collections/ContactInfo'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    ContactSubmissions,
    Categories,
    Posts,
    Comments,
    Tags,
    Projects,
    SiteSettings,
    Pages,
    Services,
    Skills,
    ContactInfo,
  ],
  globals: [
    {
      slug: 'site-config',
      label: 'Site Configuration',
      admin: {
        group: 'Site Content',
      },
      fields: [
        {
          name: 'siteName',
          type: 'text',
          required: true,
          label: 'Site Name',
        },
        {
          name: 'siteUrl',
          type: 'text',
          required: true,
          label: 'Site URL',
        },
        {
          name: 'defaultSEO',
          type: 'group',
          label: 'Default SEO Settings',
          fields: [
            {
              name: 'metaTitle',
              type: 'text',
              label: 'Default Meta Title',
            },
            {
              name: 'metaDescription',
              type: 'textarea',
              label: 'Default Meta Description',
            },
            {
              name: 'metaImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Default Meta Image',
            },
          ],
        },
        {
          name: 'analytics',
          type: 'group',
          label: 'Analytics & Tracking',
          fields: [
            {
              name: 'googleAnalyticsId',
              type: 'text',
              label: 'Google Analytics ID',
            },
            {
              name: 'facebookPixelId',
              type: 'text',
              label: 'Facebook Pixel ID',
            },
          ],
        },
      ],
    },
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
  email: nodemailerAdapter({
    defaultFromAddress: 'info@payloadcms.com',
    defaultFromName: 'Payload',
    // Nodemailer transportOptions
    transportOptions: {
      host: process.env.SMTP_HOST,
      port: 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
  }),
})
