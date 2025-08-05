import { CollectionConfig } from 'payload'

export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',
  admin: {
    useAsTitle: 'title',
    group: 'Site Content',
    description: 'Global settings for the site',
    defaultColumns: ['title', 'updatedAt'],
    preview: (doc) => `${process.env.PAYLOAD_PUBLIC_SITE_URL}/settings`,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Site Settings',
    },
    // Hero Section
    {
      name: 'hero',
      type: 'group',
      label: 'Hero Section',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Hero Title',
        },
        {
          name: 'subtitle',
          type: 'text',
          label: 'Hero Subtitle',
        },
        {
          name: 'intro',
          type: 'richText',
          label: 'Hero Introduction',
        },
        {
          name: 'heroImages',
          type: 'group',
          label: 'Hero Images',
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description: 'Main hero image for the homepage',
              },
            },
          ],
        },
        {
          name: 'ctaButton',
          type: 'group',
          label: 'Call to Action Button',
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Button Text',
            },
            {
              name: 'link',
              type: 'text',
              label: 'Button Link',
            },
          ],
        },
      ],
    },
    // Company Info
    {
      name: 'companyInfo',
      type: 'group',
      label: 'Company Information',
      fields: [
        {
          name: 'vision',
          type: 'richText',
          label: 'Company Vision',
        },
        {
          name: 'mission',
          type: 'richText',
          label: 'Company Mission',
        },
        {
          name: 'motto',
          type: 'text',
          label: 'Company Motto',
        },
        {
          name: 'companyLogo',
          type: 'upload',
          relationTo: 'media',
          label: 'Company Logo',
        },
      ],
    },
  ],
}
