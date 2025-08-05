import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichTextRenderer } from '@/components/code-block'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cache } from 'react'
import { draftMode } from 'next/headers'

export const revalidate = 0

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const params = await props.params
  const slug = params.slug
  const post = await queryPostBySlug({ slug })

  if (!post) return notFound()
  const authorName =
    typeof post.author === 'object' && post.author && 'name' in post.author
      ? ((post.author as { name?: string }).name ?? '')
      : ''

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    keywords: post.seo?.keywords,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        post.featuredImage && typeof post.featuredImage !== 'string' && post.featuredImage.url
          ? post.featuredImage.url
          : '',
      ],
      type: 'article',
      publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
      authors: [authorName],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [
        post.featuredImage && typeof post.featuredImage !== 'string' && post.featuredImage.url
          ? post.featuredImage.url
          : '',
      ],
    },
  }
}

export default async function PostPage(props: { params: Params }) {
  const params = await props.params
  const slug = params.slug
  const post = await queryPostBySlug({ slug })

  if (!post) return notFound()
  return (
    <article className="min-h-screen ">
      {/* Hero Section */}
      <div className="relative h-96 w-full">
        {post.featuredImage && typeof post.featuredImage !== 'string' && post.featuredImage.url && (
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.alt || post.title}
            fill
            className="object-cover"
            priority
          />
        )}
      </div>

      {/* Content Container */}
      <div className=" prose dark:prose-invert max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-primary text-primary-foreground text-sm px-3 py-1 rounded-full font-medium">
              {post.category && typeof post.category !== 'string' && post.category.name}
            </span>
            <span className=" text-sm">{post.readingTime} min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold  mb-6 leading-tight">{post.title}</h1>

          <p className="text-xl  mb-8 leading-relaxed">{post.excerpt}</p>

          {/* Author & Meta */}
          <div className="flex items-center justify-between border-b  pb-8">
            <div className="flex items-center gap-4">
              <div>
                <p className="font-semibold ">
                  {typeof post.author !== 'string' && post.author.name}
                </p>
                <p className=" text-sm">
                  Published on{' '}
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })
                    : 'Unknown date'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 ">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {post.views}
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
                {post.likes}
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="mb-12">
          <RichTextRenderer content={post.content?.root?.children || []} />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mb-12">
            <h3 className="text-lg font-semibold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, idx) => (
                <span
                  key={typeof tag !== 'string' ? tag.id : idx}
                  className=" px-3 py-1 rounded-full text-sm  transition-colors"
                >
                  {typeof tag !== 'string' && tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Posts */}
        {post.relatedPosts && post.relatedPosts.length > 0 && (
          <section className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-bold mb-8">Related Posts</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {post.relatedPosts.map((relatedPost, idx) => (
                <article
                  key={typeof relatedPost !== 'string' ? relatedPost.id : idx}
                  className="group"
                >
                  <Link href={`/posts/${typeof relatedPost !== 'string' && relatedPost.slug}`}>
                    <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                      {typeof relatedPost !== 'string' &&
                        typeof relatedPost.featuredImage !== 'string' && (
                          <Image
                            src={relatedPost.featuredImage.url || ''}
                            alt={relatedPost.featuredImage.alt || relatedPost.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {typeof relatedPost !== 'string' && relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                      {typeof relatedPost !== 'string' && relatedPost.excerpt}
                    </p>
                    <time dateTime={post.publishedAt ?? ''} className="text-sm text-gray-500">
                      {typeof relatedPost !== 'string' && relatedPost.publishedAt
                        ? new Date(relatedPost.publishedAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })
                        : 'Unknown date'}{' '}
                      · {typeof relatedPost !== 'string' && relatedPost.readingTime} min read
                    </time>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Back to Posts */}
        <div className="text-center mt-12 pt-8 border-t ">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2  font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
