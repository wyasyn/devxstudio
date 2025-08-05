'use server'

import configPromise from '@/payload.config'
import { getPayload } from 'payload'

export const sendEmail = async ({
  name,
  email,
  message,
}: {
  name: string
  email: string
  message: string
}) => {
  try {
    const config = await configPromise
    const payload = await getPayload({ config })

    // Save to collection (this also triggers the afterChange email hook)
    await payload.create({
      collection: 'contact-submissions',
      data: {
        name,
        email,
        message,
      },
    })

    return { success: true }
  } catch (error) {
    const err = error as Error
    console.error('Error saving contact submission:', err.message)
    return { success: false, error: err.message }
  }
}
