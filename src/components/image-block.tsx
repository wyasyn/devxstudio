import React from 'react'
import Image from 'next/image' // Assuming you're using Next.js
import Link from 'next/link'

interface ImageBlockProps {
  image: {
    url: string
    alt?: string
    width?: number
    height?: number
    filename?: string
  }
  caption?: string
  altText: string
  size: 'small' | 'medium' | 'large' | 'full'
  alignment: 'left' | 'center' | 'right'
  enableLightbox?: boolean
  link?: {
    type: 'none' | 'internal' | 'external'
    internalLink?: {
      slug: string
      relationTo: string
    }
    externalLink?: string
    openInNewTab?: boolean
  }
  spacing?: {
    marginTop: 'none' | 'small' | 'medium' | 'large'
    marginBottom: 'none' | 'small' | 'medium' | 'large'
  }
}

const ImageBlockComponent: React.FC<ImageBlockProps> = ({
  image,
  caption,
  altText,
  size = 'medium',
  alignment = 'center',
  enableLightbox = false,
  link,
  spacing,
}) => {
  // Size classes
  const sizeClasses = {
    small: 'max-w-sm',
    medium: 'max-w-2xl',
    large: 'max-w-4xl',
    full: 'w-full max-w-none',
  }

  // Alignment classes
  const alignmentClasses = {
    left: 'mx-0',
    center: 'mx-auto',
    right: 'ml-auto mr-0',
  }

  // Spacing classes
  const spacingClasses = {
    none: '',
    small: '4',
    medium: '8',
    large: '12',
  }

  const marginTopClass = spacing?.marginTop ? `mt-${spacingClasses[spacing.marginTop]}` : 'mt-8'
  const marginBottomClass = spacing?.marginBottom
    ? `mb-${spacingClasses[spacing.marginBottom]}`
    : 'mb-8'

  const containerClasses = `
    ${sizeClasses[size]}
    ${size !== 'full' ? alignmentClasses[alignment] : ''}
    ${marginTopClass}
    ${marginBottomClass}
  `
    .trim()
    .replace(/\s+/g, ' ')

  const handleLightboxClick = () => {
    if (enableLightbox) {
      // Implement your lightbox logic here
      // You could use a library like Fancybox, PhotoSwipe, or a custom modal
      console.log('Open lightbox for:', image.url)
    }
  }

  const renderImage = () => (
    <div className="relative overflow-hidden rounded-lg shadow-md">
      <Image
        src={image.url}
        alt={altText || image.alt || ''}
        width={image.width || 800}
        height={image.height || 600}
        className={`
          w-full h-auto object-cover
          ${enableLightbox ? 'cursor-pointer hover:scale-105 transition-transform duration-300' : ''}
        `}
        onClick={enableLightbox ? handleLightboxClick : undefined}
        priority={false} // Set to true for above-the-fold images
      />
    </div>
  )

  const renderWithLink = () => {
    if (!link || link.type === 'none') {
      return renderImage()
    }

    if (link.type === 'internal' && link.internalLink) {
      // Construct internal link URL based on your routing structure
      const href = `/${link.internalLink.relationTo}/${link.internalLink.slug}`
      return <Link href={href}>{renderImage()}</Link>
    }

    if (link.type === 'external' && link.externalLink) {
      return (
        <a
          href={link.externalLink}
          target={link.openInNewTab ? '_blank' : '_self'}
          rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
          className="block"
        >
          {renderImage()}
        </a>
      )
    }

    return renderImage()
  }

  return (
    <figure className={containerClasses}>
      {renderWithLink()}
      {caption && (
        <figcaption className="mt-4 text-sm text-gray-600 text-center italic">{caption}</figcaption>
      )}
    </figure>
  )
}

export default ImageBlockComponent

// Usage in your blog post renderer:
/*
import ImageBlockComponent from './ImageBlockComponent'

// In your main content renderer:
const renderBlocks = (blocks: any[]) => {
  return blocks.map((block, index) => {
    switch (block.blockType) {
      case 'imageBlock':
        return (
          <ImageBlockComponent
            key={index}
            {...block}
          />
        )
      // Handle other block types...
      default:
        return null
    }
  })
}
*/
