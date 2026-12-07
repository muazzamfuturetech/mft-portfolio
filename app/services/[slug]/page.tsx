import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { buttonVariants } from '@/components/ui/button'
import { getService, services } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return pageMetadata({
    title: `${service.title} | ${siteConfig.name}`,
    description: service.description,
    path: `/services/${service.slug}`,
  })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <PageShell>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.intro[0]}
        crumbs={[{ href: '/services', label: 'Services' }]}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        {service.intro.slice(1).map((paragraph) => (
          <p key={paragraph} className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {paragraph}
          </p>
        ))}

        <h2 className="mt-14 text-3xl font-semibold">Who it is for</h2>
        <ul className="mt-6 flex flex-col gap-3">
          {service.fit.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-3xl font-semibold">What the work includes</h2>
        <ul className="mt-6 flex flex-col gap-3">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-3xl font-semibold">What you can point to</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          We do not put a client logo or a result figure on this page unless that client has agreed and the figure comes from their project. During an engagement, the evidence is the work itself.
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {service.delivery.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/contact" className={buttonVariants({ className: 'h-11 px-5' })}>
            Talk about this service
          </Link>
          <Link href="/work" className={buttonVariants({ variant: 'outline', className: 'h-11 px-5' })}>
            See concept studies
          </Link>
        </div>

        <h2 className="mt-16 text-2xl font-semibold">Other services</h2>
        <ul className="mt-4 flex flex-col gap-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/services/${item.slug}`} className="font-medium text-primary hover:underline">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  )
}
