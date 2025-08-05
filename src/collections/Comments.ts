import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { CollectionConfig } from 'payload'

const Comments: CollectionConfig = {
  slug: 'comments',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['post', 'author', 'status', 'createdAt'],
    group: 'Content',
    description: 'Manage blog post comments',
  },
  access: {
    read: ({ req: { user } }) => {
      // Public can read approved comments, admins can read all
      if (user) return true
      return {
        status: { equals: 'approved' },
      }
    },
    create: () => true, // Allow anonymous commenting
    update: ({ req: { user } }) => Boolean(user), // Only admins can update
    delete: ({ req: { user } }) => Boolean(user), // Only admins can delete
  },
  fields: [
    {
      name: 'post',
      type: 'relationship',
      relationTo: 'posts' as const,
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'parentComment',
      type: 'relationship',
      relationTo: 'comments',
      admin: {
        position: 'sidebar',
        description: 'Leave empty for top-level comment',
      },
    },
    {
      name: 'author',
      type: 'group',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          maxLength: 50,
          validate: (val: any) => {
            if (val && val.trim().length < 2) {
              return 'Name must be at least 2 characters'
            }
            return true
          },
        },
        {
          name: 'email',
          type: 'email',
          required: true,
          admin: {
            description: 'Email will not be displayed publicly',
          },
        },
        {
          name: 'website',
          type: 'text',
          validate: (val: any) => {
            if (val && !/^https?:\/\/.+/.test(val)) {
              return 'Website must be a valid URL starting with http:// or https://'
            }
            return true
          },
        },
        {
          name: 'isRegisteredUser',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            readOnly: true,
            description: 'Indicates if comment is from a registered user',
          },
        },
      ],
    },
    {
      name: 'message',
      type: 'richText',
      required: true,
      validate: (val) => {
        const text = JSON.stringify(val)
          .replace(/<[^>]*>/g, '')
          .trim()
        if (text.length < 10) {
          return 'Comment must be at least 10 characters long'
        }
        if (text.length > 1000) {
          return 'Comment must be less than 1000 characters'
        }
        return true
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            BlocksFeature({ blocks: [] }), // No custom blocks for comments
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            HorizontalRuleFeature(),
          ]
        },
      }),
      label: false,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Approved', value: 'approved' },
        { label: 'Spam', value: 'spam' },
        { label: 'Rejected', value: 'rejected' },
      ],
      defaultValue: 'pending',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'moderationNotes',
      type: 'textarea',
      admin: {
        position: 'sidebar',
        description: 'Internal notes for moderation (not visible to public)',
        condition: (data, siblingData, { user }) => Boolean(user),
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
      name: 'metadata',
      type: 'group',
      admin: {
        position: 'sidebar',
        condition: (data, siblingData, { user }) => Boolean(user),
      },
      fields: [
        {
          name: 'ipAddress',
          type: 'text',
          admin: {
            readOnly: true,
            description: 'IP address for spam prevention',
          },
        },
        {
          name: 'userAgent',
          type: 'text',
          admin: {
            readOnly: true,
            description: 'Browser information',
          },
        },
        {
          name: 'flaggedAsSpam',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          name: 'reportCount',
          type: 'number',
          defaultValue: 0,
          min: 0,
          admin: {
            readOnly: true,
            description: 'Number of times this comment was reported',
          },
        },
      ],
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        // Set metadata from request
        if (req && data) {
          data.metadata = data.metadata || {}
          data.metadata.ipAddress =
            (req.headers.get && (req.headers.get('x-forwarded-for') as string))
              ?.split(',')[0]
              ?.trim() ||
            (typeof req.headers.get === 'function' ? req.headers.get('x-forwarded-for') : '') ||
            ''
          data.metadata.userAgent =
            (req.headers.get && req.headers.get('user-agent')) ||
            (typeof req.headers.get === 'function' ? req.headers.get('user-agent') : '') ||
            ''
        }

        // Check if author is a registered user
        if (req?.user && req.user.email === data?.author?.email) {
          data.author.isRegisteredUser = true
          data.status = 'approved' // Auto-approve registered users
        }

        // Simple spam detection
        const message = JSON.stringify(data?.message).toLowerCase()
        const spamKeywords = ['buy now', 'click here', 'free money', 'guarantee']
        const hasSpamKeywords = spamKeywords.some((keyword) => message.includes(keyword))

        if (data && hasSpamKeywords) {
          data.status = 'spam'
          data.metadata = data.metadata || {}
          data.metadata.flaggedAsSpam = true
        }

        return data
      },
    ],
    afterChange: [
      ({ doc, operation }) => {
        // Send notification emails, update comment counts, etc.
        if (operation === 'create' && doc.status === 'approved') {
          console.log(`New approved comment on post ${doc.post}`)
          // Add your notification logic here
        }
      },
    ],
  },
  timestamps: true,
}

export default Comments
