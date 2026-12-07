import type { Metadata } from 'next'
import { absoluteUrl, siteConfig } from '@/lib/site'

const shareImage = {
  url: '/images/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Muazzam Future Tech, SaaS and agentic AI',
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const canonical = absoluteUrl(path)

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: siteConfig.name,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [shareImage.url],
    },
  }
}
