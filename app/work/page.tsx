import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { WorkCard } from '@/components/work-card'
import { concepts } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Work | ${siteConfig.name}`,
  description:
    'Concept studies from Muazzam Future Tech. These are illustrative product ideas, not client case studies, until partners agree to be named.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Work"
        title="Concept studies"
        description="These three studies show the kind of product we design. They are not client deliveries. The pictures are generic mockups, and the sample numbers on them are not anyone’s data. Named case studies will replace them when a partner agrees to be referenced."
      />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {concepts.map((concept, index) => (
            <li key={concept.slug}>
              <WorkCard concept={concept} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  )
}
