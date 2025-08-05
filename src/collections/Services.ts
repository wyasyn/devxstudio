import { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Service Description',
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      label: 'Short Description',
      admin: {
        description: 'Brief description for cards/previews',
      },
    },
    {
      name: 'serviceImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Service Image',
      required: true,
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: 'Service Icon',
      admin: {
        description: 'Icon for service cards (SVG recommended)',
      },
    },
    {
      name: 'features',
      type: 'array',
      label: 'Service Features',
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'pricing',
      type: 'group',
      label: 'Pricing Information',
      fields: [
        {
          name: 'startingPrice',
          type: 'number',
          label: 'Starting Price',
        },
        {
          name: 'currency',
          type: 'text',
          defaultValue: 'USD',
        },
        {
          name: 'pricingNote',
          type: 'text',
          label: 'Pricing Note',
          admin: {
            description: 'e.g., "Starting from" or "Custom quote"',
          },
        },
      ],
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Active Service',
      defaultValue: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Service',
      defaultValue: false,
    },
  ],
}
