import type { MetadataRoute } from 'next'
import { concepts, projects, services } from '@/lib/content'
import { absoluteUrl } from '@/lib/site'

const routes: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/about', priority: 0.8 },
  { path: '/services', priority: 0.8 },
  { path: '/services/agentic-ai', priority: 0.8 },
  { path: '/services/mvp-to-saas', priority: 0.8 },
  ...services
    .filter((service) => service.slug !== 'agentic-ai' && service.slug !== 'mvp-to-saas')
    .map((service) => ({ path: `/services/${service.slug}`, priority: 0.7 })),
  { path: '/work', priority: 0.7 },
  ...projects.map((project) => ({ path: `/work/${project.slug}`, priority: 0.7 })),
  ...concepts.map((concept) => ({ path: `/work/${concept.slug}`, priority: 0.5 })),
  { path: '/contact', priority: 0.7 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-08')

  return routes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: 'monthly',
    priority: route.priority,
  }))
}
