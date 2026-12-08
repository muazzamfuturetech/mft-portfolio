import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { WorkCard } from '@/components/work-card'
import { concepts, projects } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Work | ${siteConfig.name}`,
  description:
    'Work from Muazzam Future Tech, including the Smart Student Performance System and concept studies shown until a partner agrees to be named.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Work"
        title="Selected work"
        description="Smart Student Performance System is a finished CS619 final year project. The studies below it show the kind of product we design. Their pictures are illustrative mockups, and named case studies will join them when a partner agrees to be referenced."
      />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <h2 className="text-2xl font-semibold">Built</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <WorkCard concept={project} index={index} />
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-2xl font-semibold">Concept studies</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          Illustrative studies. The pictures are generic mockups, and the sample numbers on them are not anyone’s data.
        </p>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
