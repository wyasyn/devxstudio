import { Block } from 'payload'

const ImageBlock: Block = {
  slug: 'imageBlock',
  labels: {
    singular: 'Image',
    plural: 'Images',
  },
  imageURL: '/path/to/image-block-icon.svg', // Optional: Add an icon for the admin UI
  imageAltText: 'Image Block',
  interfaceName: 'ImageBlockType',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media' as const, // Assumes you have a 'media' collection
      required: true,
      admin: {
        description: 'Select an image to display in the blog post',
      },
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Optional caption that appears below the image',
        placeholder: 'Enter image caption...',
      },
    },
    {
      name: 'altText',
      type: 'text',
      required: true,
      admin: {
        description: 'Alternative text for accessibility (required for SEO)',
        placeholder: 'Describe the image for screen readers...',
      },
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'medium',
      options: [
        {
          label: 'Small',
          value: 'small',
        },
        {
          label: 'Medium',
          value: 'medium',
        },
        {
          label: 'Large',
          value: 'large',
        },
        {
          label: 'Full Width',
          value: 'full',
        },
      ],
      admin: {
        description: 'Choose the display size of the image',
      },
    },
    {
      name: 'alignment',
      type: 'select',
      defaultValue: 'center',
      options: [
        {
          label: 'Left',
          value: 'left',
        },
        {
          label: 'Center',
          value: 'center',
        },
        {
          label: 'Right',
          value: 'right',
        },
      ],
      admin: {
        description: 'Image alignment within the content',
        condition: (data) => data.size !== 'full', // Hide alignment for full-width images
      },
    },
    {
      name: 'enableLightbox',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Allow users to click to view larger version',
      },
    },
    {
      name: 'link',
      type: 'group',
      admin: {
        description: 'Optional: Make the image clickable',
        condition: (data) => !data.enableLightbox, // Don't show if lightbox is enabled
      },
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'none',
          options: [
            {
              label: 'None',
              value: 'none',
            },
            {
              label: 'Internal Page',
              value: 'internal',
            },
            {
              label: 'External URL',
              value: 'external',
            },
          ],
        },
        {
          name: 'internalLink',
          type: 'relationship',
          relationTo: ['posts'] as const, // Adjust based on your collections
          admin: {
            condition: (data, siblingData) => siblingData.type === 'internal',
          },
        },
        {
          name: 'externalLink',
          type: 'text',
          admin: {
            condition: (data, siblingData) => siblingData.type === 'external',
            placeholder: 'https://example.com',
          },
          validate: (val: string, { siblingData }: any) => {
            if (siblingData.type === 'external' && val) {
              if (!/^https?:\/\/.+/.test(val)) {
                return 'Please enter a valid URL starting with http:// or https://'
              }
            }
            return true
          },
        },
        {
          name: 'openInNewTab',
          type: 'checkbox',
          defaultValue: true,
          admin: {
            condition: (data, siblingData) => siblingData.type === 'external',
            description: 'Open link in a new tab/window',
          },
        },
      ],
    },
    {
      name: 'spacing',
      type: 'group',
      admin: {
        description: 'Control spacing around the image',
      },
      fields: [
        {
          name: 'marginTop',
          type: 'select',
          defaultValue: 'medium',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
          ],
        },
        {
          name: 'marginBottom',
          type: 'select',
          defaultValue: 'medium',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' },
          ],
        },
      ],
    },
  ],
}

export default ImageBlock
