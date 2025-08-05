import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import config from '@/payload.config'

const headers = await getHeaders()
const payloadConfig = await config
const payload = await getPayload({ config: payloadConfig })

// Get site settings (hero, vision, motto, etc.)
export const getSiteSettings = async () => {
  try {
    const settings = await payload.find({
      collection: 'site-settings',
      limit: 1,
    })
    return settings.docs[0] || null
  } catch (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
}

// Get global site config
export const getSiteConfig = async () => {
  try {
    const config = await payload.findGlobal({
      slug: 'site-config',
    })
    return config
  } catch (error) {
    console.error('Error fetching site config:', error)
    return null
  }
}

// Get page by slug (for About Us, Contact, etc.)
export const getPageBySlug = async (slug: string) => {
  try {
    const pages = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: slug,
        },
      },
      limit: 1,
    })
    return pages.docs[0] || null
  } catch (error) {
    console.error(`Error fetching page with slug ${slug}:`, error)
    return null
  }
}

// Get all active services
export const getServices = async (featured = false) => {
  try {
    const whereClause = {
      featured: { equals: true },
    }

    if (featured) {
      whereClause.featured = { equals: true }
    }

    const services = await payload.find({
      collection: 'services',
      where: whereClause,
      sort: 'title',
    })
    return services.docs
  } catch (error) {
    console.error('Error fetching services:', error)
    return []
  }
}

// Get skills by category
export const getSkills = async (category = null) => {
  try {
    const whereClause = {
      category: { equals: true },
    }

    if (category) {
      whereClause.category = { equals: category }
    }

    const skills = await payload.find({
      collection: 'skills',
      where: whereClause,
      sort: 'name',
    })
    return skills.docs
  } catch (error) {
    console.error('Error fetching skills:', error)
    return []
  }
}

// Get contact information
export const getContactInfo = async () => {
  try {
    const contact = await payload.find({
      collection: 'contact-info',
      limit: 1,
    })
    return contact.docs[0] || null
  } catch (error) {
    console.error('Error fetching contact info:', error)
    return null
  }
}

// Example usage in your Next.js pages or components
export const getHomePageData = async () => {
  const [siteSettings, featuredServices, skills, contactInfo] = await Promise.all([
    getSiteSettings(),
    getServices(true), // Only featured services
    getSkills(),
    getContactInfo(),
  ])

  return {
    hero: siteSettings?.hero,
    vision: siteSettings?.companyInfo?.vision,
    motto: siteSettings?.companyInfo?.motto,
    services: featuredServices,
    skills,
    contact: contactInfo,
  }
}
