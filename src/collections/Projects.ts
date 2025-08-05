import { CollectionConfig } from 'payload'

const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'featured', 'updatedAt'],
    group: 'Content',
    description: 'Manage your portfolio projects',
    preview: (doc) => `${process.env.PAYLOAD_PUBLIC_SITE_URL}/projects/${doc.slug}`,
  },
  access: {
    read: () => true, // Public read access for portfolio
    create: ({ req: { user } }) => Boolean(user), // Only authenticated users can create
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Project Title',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ value, originalDoc, data }) => {
            if (data?.title && !value) {
              return data.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')
            }
            return value
          },
        ],
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Short Description',
      admin: {
        description: 'Brief description for project cards and previews',
      },
    },
    {
      name: 'longDescription',
      type: 'richText',
      label: 'Detailed Description',
      admin: {
        description: 'Full project details, process, and outcomes',
      },
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Featured Image',
      admin: {
        description: 'Main image displayed on project cards',
      },
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Project Gallery',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Image Caption',
        },
      ],
    },
    {
      name: 'technologies',
      type: 'array',
      label: 'Technologies Used',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'category',
          type: 'select',
          options: [
            { label: 'Frontend', value: 'frontend' },
            { label: 'Backend', value: 'backend' },
            { label: 'Database', value: 'database' },
            { label: 'DevOps', value: 'devops' },
            { label: 'Design', value: 'design' },
            { label: 'Mobile', value: 'mobile' },
            { label: 'Other', value: 'other' },
          ],
        },
      ],
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Web Development', value: 'web-development' },
        { label: 'Mobile App', value: 'mobile-app' },
        { label: 'Desktop Application', value: 'desktop-app' },
        { label: 'UI/UX Design', value: 'ui-ux-design' },
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'API Development', value: 'api-development' },
        { label: 'Data Visualization', value: 'data-visualization' },
        { label: 'Machine Learning', value: 'machine-learning' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'completed',
      options: [
        { label: 'In Progress', value: 'in-progress' },
        { label: 'Completed', value: 'completed' },
        { label: 'On Hold', value: 'on-hold' },
        { label: 'Archived', value: 'archived' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Project',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Display this project prominently on the homepage',
      },
    },
    {
      name: 'startDate',
      type: 'date',
      label: 'Project Start Date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'endDate',
      type: 'date',
      label: 'Project End Date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'client',
      type: 'text',
      label: 'Client/Company',
      admin: {
        description: 'Client name or personal project',
      },
    },
    {
      name: 'role',
      type: 'text',
      label: 'Your Role',
      admin: {
        description: 'e.g., Full Stack Developer, UI Designer, etc.',
      },
    },
    {
      name: 'teamSize',
      type: 'number',
      label: 'Team Size',
      admin: {
        description: 'Number of people who worked on this project',
      },
    },
    {
      name: 'links',
      type: 'group',
      label: 'Project Links',
      fields: [
        {
          name: 'liveUrl',
          type: 'text',
          label: 'Live URL',
          validate: (value: any) => {
            if (value && !value.match(/^https?:\/\/.+/)) {
              return 'Please enter a valid URL starting with http:// or https://'
            }
            return true
          },
        },
        {
          name: 'githubUrl',
          type: 'text',
          label: 'GitHub Repository',
          validate: (value: any) => {
            if (value && !value.match(/^https?:\/\/.+/)) {
              return 'Please enter a valid URL starting with http:// or https://'
            }
            return true
          },
        },
        {
          name: 'caseStudyUrl',
          type: 'text',
          label: 'Case Study URL',
          validate: (value: any) => {
            if (value && !value.match(/^https?:\/\/.+/)) {
              return 'Please enter a valid URL starting with http:// or https://'
            }
            return true
          },
        },
      ],
    },
    {
      name: 'challenges',
      type: 'array',
      label: 'Key Challenges',
      fields: [
        {
          name: 'challenge',
          type: 'text',
          required: true,
        },
        {
          name: 'solution',
          type: 'textarea',
          label: 'How you solved it',
        },
      ],
    },
    {
      name: 'achievements',
      type: 'array',
      label: 'Key Achievements',
      fields: [
        {
          name: 'achievement',
          type: 'text',
          required: true,
        },
        {
          name: 'metric',
          type: 'text',
          label: 'Measurable Result',
          admin: {
            description: 'e.g., "50% performance improvement", "10k+ users"',
          },
        },
      ],
    },
    {
      name: 'testimonial',
      type: 'group',
      label: 'Client Testimonial',
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          label: 'Testimonial Quote',
        },
        {
          name: 'author',
          type: 'text',
          label: 'Author Name',
        },
        {
          name: 'authorTitle',
          type: 'text',
          label: 'Author Title/Position',
        },
        {
          name: 'authorImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Author Photo',
        },
      ],
    },
    {
      name: 'seoTitle',
      type: 'text',
      label: 'SEO Title',
      admin: {
        position: 'sidebar',
        description: 'Custom title for search engines',
      },
    },
    {
      name: 'seoDescription',
      type: 'textarea',
      label: 'SEO Description',
      admin: {
        position: 'sidebar',
        description: 'Meta description for search engines',
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        // Auto-generate SEO title if not provided
        if (!data.seoTitle && data.title) {
          data.seoTitle = `${data.title} - Portfolio Project`
        }

        // Auto-generate SEO description if not provided
        if (!data.seoDescription && data.description) {
          data.seoDescription = data.description.substring(0, 160)
        }

        return data
      },
    ],
  },
}

export default Projects
