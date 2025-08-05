import { Callout } from '@/blocks/Callout'
import { CodeBlock } from '@/blocks/CodeBlock'
import ImageBlock from '@/blocks/MediaBlock'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { CollectionConfig } from 'payload'
import slugify from 'slugify'

const Posts: CollectionConfig = {
  slug: 'posts',

  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'likes', 'createdAt'],
    group: 'Content',
    description: 'Manage blog posts and articles',
    preview: (doc) => `${process.env.PAYLOAD_PUBLIC_SITE_URL}/posts/${doc.slug}`,
  },
  access: {
    read: ({ req: { user } }) => {
      // Public can read published posts, admins can read all
      if (user) return true
      return {
        status: { equals: 'published' },
      }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      minLength: 5,
      maxLength: 100,
      admin: {
        placeholder: 'Enter a compelling title...',
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      required: true,
      admin: {
        readOnly: true,
        description: 'Auto-generated from title',
      },
      validate: (val: any) => {
        if (val && !/^[a-z0-9-]+$/.test(val)) {
          return 'Slug must contain only lowercase letters, numbers, and hyphens'
        }
        return true
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Archived', value: 'archived' },
      ],
      defaultValue: 'draft',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
        condition: (data) => data.status === 'published',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 200,
      admin: {
        placeholder: 'Brief description for previews and SEO...',
        description: 'This will be used in post previews and meta descriptions',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Main image for the post (recommended: 1200x630px)',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            BlocksFeature({ blocks: [CodeBlock, Callout, ImageBlock] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
          ]
        },
      }),
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'likes',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'views',
      type: 'number',
      defaultValue: 0,
      min: 0,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'readingTime',
      type: 'number',
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Estimated reading time in minutes',
      },
    },
    {
      name: 'relatedPosts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 3,
      filterOptions: ({ id }) => ({
        id: { not_equals: id }, // Exclude current post
      }),
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          maxLength: 60,
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          maxLength: 160,
        },
        {
          name: 'keywords',
          type: 'text',
          admin: {
            placeholder: 'keyword1, keyword2, keyword3',
          },
        },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        // Generate slug from title
        if (data?.title && (!data.slug || operation === 'create')) {
          data.slug = slugify(data.title, {
            lower: true,
            strict: true,
            remove: /[*+~.()'"!:@]/g,
          })
        }

        // Set published date when status changes to published
        if (data?.status === 'published' && !data.publishedAt) {
          data.publishedAt = new Date()
        }

        // Calculate reading time (average 200 words per minute)
        if (data?.content) {
          const wordCount = JSON.stringify(data.content).split(' ').length
          data.readingTime = Math.ceil(wordCount / 200)
        }

        // Auto-populate SEO fields if not set
        if (!data?.seo?.metaTitle && data?.title) {
          data.seo = data.seo || {}
          data.seo.metaTitle = data.title
        }
        if (!data?.seo?.metaDescription && data?.excerpt) {
          data.seo = data.seo || {}
          data.seo.metaDescription = data.excerpt
        }

        return data
      },
    ],
    afterChange: [
      ({ doc, operation }) => {
        // Clear cache or trigger revalidation
        if (operation === 'update' && doc.status === 'published') {
          // Add your cache clearing logic here
          console.log(`Post ${doc.slug} updated, clearing cache...`)
        }
      },
    ],
  },
  versions: {
    drafts: true,
    maxPerDoc: 10,
  },
  timestamps: true,
}

export default Posts
