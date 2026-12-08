import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Concept, Project } from '@/lib/content'
import { ScrollReveal } from '@/components/scroll-reveal'
import { TiltCard } from '@/components/tilt-card'

export function WorkCard({ concept, index = 0 }: { concept: Concept | Project; index?: number }) {
  return (
    <ScrollReveal delay={index * 110}>
      <TiltCard className="rounded-2xl" maxTilt={6}>
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
          <Link href={`/work/${concept.slug}`} className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={concept.image}
                alt={concept.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <span className="w-fit rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent-foreground">
                {concept.tag}
              </span>
              <h3 className="flex items-center justify-between gap-3 text-xl font-semibold">
                {concept.title}
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-primary" aria-hidden="true" />
              </h3>
              <p className="leading-relaxed text-muted-foreground">{concept.summary}</p>
            </div>
          </Link>
        </article>
      </TiltCard>
    </ScrollReveal>
  )
}
