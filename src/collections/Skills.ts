import { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Skill Name',
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Design', value: 'design' },
        { label: 'Development', value: 'development' },
        { label: 'Marketing', value: 'marketing' },
        { label: 'Strategy', value: 'strategy' },
        { label: 'Other', value: 'other' },
      ],
      required: true,
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: 'Skill Icon',
      required: true,
      admin: {
        description: 'Icon representing this skill (SVG recommended)',
      },
    },
    {
      name: 'proficiencyLevel',
      type: 'number',
      min: 1,
      max: 100,
      label: 'Proficiency Level (%)',
      admin: {
        description: 'Percentage for progress bars',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Skill Description',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'Show on Website',
      defaultValue: true,
    },
  ],
}
