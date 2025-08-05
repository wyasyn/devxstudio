import { CollectionConfig } from 'payload'

export const ContactInfo: CollectionConfig = {
  slug: 'contact-info',
  admin: {
    useAsTitle: 'title',
    group: 'Contact',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Contact Information',
    },
    {
      name: 'officeAddress',
      type: 'group',
      label: 'Office Address',
      fields: [
        {
          name: 'street',
          type: 'text',
          label: 'Street Address',
        },
        {
          name: 'city',
          type: 'text',
          label: 'City',
        },
        {
          name: 'state',
          type: 'text',
          label: 'State/Province',
        },
        {
          name: 'zipCode',
          type: 'text',
          label: 'ZIP/Postal Code',
        },
        {
          name: 'country',
          type: 'text',
          label: 'Country',
        },
      ],
    },
    {
      name: 'contactMethods',
      type: 'array',
      label: 'Contact Methods',
      fields: [
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Phone', value: 'phone' },
            { label: 'Email', value: 'email' },
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'Skype', value: 'skype' },
          ],
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
          label: 'Contact Value',
        },
        {
          name: 'label',
          type: 'text',
          label: 'Display Label',
          admin: {
            description: 'e.g., "Main Office", "Sales Team"',
          },
        },
        {
          name: 'isPrimary',
          type: 'checkbox',
          label: 'Primary Contact',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'socialMedia',
      type: 'array',
      label: 'Social Media Links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Twitter', value: 'twitter' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Behance', value: 'behance' },
            { label: 'Dribbble', value: 'dribbble' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'Profile URL',
        },
        {
          name: 'isActive',
          type: 'checkbox',
          label: 'Show on Website',
          defaultValue: true,
        },
      ],
    },
    {
      name: 'businessHours',
      type: 'array',
      label: 'Business Hours',
      fields: [
        {
          name: 'day',
          type: 'select',
          options: [
            { label: 'Monday', value: 'monday' },
            { label: 'Tuesday', value: 'tuesday' },
            { label: 'Wednesday', value: 'wednesday' },
            { label: 'Thursday', value: 'thursday' },
            { label: 'Friday', value: 'friday' },
            { label: 'Saturday', value: 'saturday' },
            { label: 'Sunday', value: 'sunday' },
          ],
          required: true,
        },
        {
          name: 'openTime',
          type: 'text',
          label: 'Opening Time',
          admin: {
            description: 'e.g., 9:00 AM',
          },
        },
        {
          name: 'closeTime',
          type: 'text',
          label: 'Closing Time',
          admin: {
            description: 'e.g., 6:00 PM',
          },
        },
        {
          name: 'isClosed',
          type: 'checkbox',
          label: 'Closed',
          defaultValue: false,
        },
      ],
    },
  ],
}
