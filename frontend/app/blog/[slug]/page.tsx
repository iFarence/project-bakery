import type { Metadata } from 'next'
import BlogDetailClient from './BlogDetailClient'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'

interface Post {
  title: string
  slug: string
  thumbnail: string | null
  excerpt: string | null
  createdAt: string
}

async function getPost(slug: string): Promise<Post | null> {
  try {
    const res = await fetch(`${API_URL}/posts/${slug}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return {
      title: 'Artikel Tidak Ditemukan',
      description: 'Artikel yang kamu cari tidak tersedia.',
    }
  }

  const thumbnailUrl = post.thumbnail
    ? `${API_URL}/uploads/${post.thumbnail}`
    : '/og-image.jpg'

  return {
    title: post.title,
    description: post.excerpt ?? post.title,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt ?? '',
      url: `/blog/${post.slug}`,
      siteName: 'Kooki',
      locale: 'id_ID',
      publishedTime: post.createdAt,
      images: [
        {
          url: thumbnailUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt ?? '',
      images: [thumbnailUrl],
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <BlogDetailClient slug={slug} />
}