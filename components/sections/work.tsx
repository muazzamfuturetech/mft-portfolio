import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import { WorkCard } from '@/components/work-card'
import { concepts } from '@/lib/content'

export function Work() {
  return (
    <section id="work" className="py-20 md:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="work-title"
          eyebrow="Concept studies"
          title="The kinds of products we design"
          description="Illustrative studies, not client deliveries. The pictures are generic mockups. Named work will replace them when a partner agrees to be referenced."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {concepts.map((concept, index) => (
            <li key={concept.slug}>
              <WorkCard concept={concept} index={index} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link href="/work" className="text-sm font-semibold text-primary hover:underline">
            Read the concept studies
          </Link>
        </p>
      </div>
    </section>
  )
}
