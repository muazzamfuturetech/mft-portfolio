import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import { WorkCard } from '@/components/work-card'
import { concepts, projects } from '@/lib/content'

export function Work() {
  return (
    <section id="work" className="py-20 md:py-28" aria-labelledby="work-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="A finished system, and studies of what we would build"
          description="Smart Student Performance System is a CS619 final year project for records, attendance, marks and an early risk flag. The other cards are concept studies. Their pictures are illustrative mockups, shown until a partner agrees to be named."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...projects, ...concepts].map((concept, index) => (
            <li key={concept.slug}>
              <WorkCard concept={concept} index={index} />
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <Link href="/work" className="text-sm font-semibold text-primary hover:underline">
            See all work
          </Link>
        </p>
      </div>
    </section>
  )
}
