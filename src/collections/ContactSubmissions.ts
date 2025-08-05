import { CollectionConfig } from 'payload'

const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  access: {
    read: () => true,
    create: () => true, // Allow public to submit contact form
    update: () => false, // No updates allowed
    delete: () => false, // No deletions allowed
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'createdAt'],
    group: 'Contact',
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email', required: true },
    { name: 'message', type: 'textarea', required: true },
  ],
  hooks: {
    afterChange: [
      async ({ doc, req }) => {
        const payload = req.payload

        await payload.sendEmail({
          to: process.env.SMTP_USER, // You receive the message
          from: process.env.SMTP_USER,
          subject: `New Contact Message from ${doc.name}`,
          html: `
            <h2>Contact Message</h2>
            <p><strong>Name:</strong> ${doc.name}</p>
            <p><strong>Email:</strong> ${doc.email}</p>
            <p><strong>Message:</strong><br>${doc.message}</p>
          `,
        })
      },
    ],
  },
}

export default ContactSubmissions
