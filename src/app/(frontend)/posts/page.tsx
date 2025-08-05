import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { PageRange } from '@/components/page-range'
import { PostPagination } from '@/components/PostPagination'
import BlogCard from '@/components/BlogCard'

export const dynamic = 'force-static'
export const revalidate = 600

export const metadata: Metadata = {
  title: 'Blog Posts',
  description: 'Discover our latest articles and insights',
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

export default async function PostsPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams
  const currentPage = Number(searchParams.page) || 1
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    depth: 2,
    pagination: true,
    limit: 6,
    page: currentPage,
    sort: '-publishedAt',
    overrideAccess: false,
    where: {
      status: {
        equals: 'published',
      },
    },
  })
  if (!posts) {
    return <div className="text-center">No posts found</div>
  }

  if (posts.totalDocs === 0) {
    return <div className="text-center">No posts available</div>
  }

  if (posts.docs.length === 0) {
    return <div className="text-center">No posts found for this page</div>
  }

  return (
    <div className="min-h-screen ">
      <div className="container mb-8">
        <PageRange
          collection="posts"
          currentPage={posts.page}
          limit={12}
          totalDocs={posts.totalDocs}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 container">
        {posts.docs.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
      {posts.totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <PostPagination currentPage={currentPage} totalPages={posts.totalPages} />
        </div>
      )}
    </div>
  )
}
