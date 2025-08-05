import Link from 'next/link'
import React from 'react'
import { Card, CardContent } from './ui/card'
import { Post } from '@/payload-types'
import Image from 'next/image'

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <Card className="p-0 gap-0 shadow-sm hover:shadow-lg transition-shadow duration-300 ">
        {post.featuredImage && typeof post.featuredImage !== 'string' && post.featuredImage.url && (
          <div className="relative w-full aspect-[3/4] overflow-clip rounded-t-lg">
            <Image
              src={post.featuredImage.url}
              alt={post.featuredImage.alt || post.title}
              width={600}
              height={400}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <CardContent className="p-4 m-0">
          <h2 className="text-xl font-bold mb-2">{post.title}</h2>
          <p className=" mb-4 line-clamp-3">{post.excerpt}</p>
          <time dateTime={post.publishedAt ?? ''} className="text-sm ">
            {post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })
              : 'Unknown date'}{' '}
            · {post.readingTime ?? '?'} min read
          </time>
        </CardContent>
      </Card>
    </Link>
  )
}
