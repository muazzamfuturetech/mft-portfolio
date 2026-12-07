import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { services } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Services | ${siteConfig.name}`,
  description:
    'SaaS product development, agentic AI for support and operations, automation, web and mobile apps, cloud engineering and product design.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Services"
        description="Six ways we work with a team, from a startup’s first SaaS release to agents that sit inside support and operations. Each page says what the work includes and what you receive. It does not invent client results."
      />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <ul className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{service.eyebrow}</span>
                <h2 className="flex items-start justify-between gap-3 text-2xl font-semibold">
                  {service.title}
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                </h2>
                <p className="leading-relaxed text-muted-foreground">{service.cardBody}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  )
}
