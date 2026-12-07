import Link from 'next/link'
import { ArrowUpRight, Bot, Cloud, Code2, LayoutDashboard, Palette, Workflow } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { ScrollReveal } from '@/components/scroll-reveal'
import { TiltCard } from '@/components/tilt-card'
import { services } from '@/lib/content'

const icons = {
  'mvp-to-saas': LayoutDashboard,
  'agentic-ai': Bot,
  'ai-automation': Workflow,
  'web-and-mobile': Code2,
  'cloud-devops': Cloud,
  'product-design': Palette,
}

export function Services() {
  return (
    <section id="services" className="bg-secondary/50 py-20 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="services-title"
          eyebrow="What we do"
          title="End-to-end software, engineered for the AI era"
          description="One team for strategy, design, engineering and ongoing AI operations."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.slug as keyof typeof icons]
            return (
            <li key={service.slug}>
              <ScrollReveal delay={index * 80}>
                <TiltCard className="rounded-2xl">
                <Link href={`/services/${service.slug}`} className="flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <span className="relative flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover/card:bg-primary group-hover/card:text-primary-foreground">
                    <Icon className="size-6 transition-transform duration-500 group-hover/card:rotate-[8deg] group-hover/card:scale-110" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold transition-colors group-hover/card:text-primary">{service.cardTitle}</h3>
                  <p className="leading-relaxed text-muted-foreground">{service.cardBody}</p>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read the service <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
                </TiltCard>
              </ScrollReveal>
            </li>
            )
          })}
        </ul>
        <p className="mt-10 text-center">
          <Link href="/services" className="text-sm font-semibold text-primary hover:underline">
            Browse all services
          </Link>
        </p>
      </div>
    </section>
  )
}
