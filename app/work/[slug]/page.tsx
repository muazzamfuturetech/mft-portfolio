import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { buttonVariants } from '@/components/ui/button'
import { concepts, getConcept, getProject, projects } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export function generateStaticParams() {
  return [...projects, ...concepts].map((item) => ({ slug: item.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (project) {
    return pageMetadata({
      title: `${project.title} | ${siteConfig.name}`,
      description: project.description,
      path: `/work/${project.slug}`,
    })
  }
  const concept = getConcept(slug)
  if (!concept) return {}
  return pageMetadata({
    title: `${concept.title} concept | ${siteConfig.name}`,
    description: concept.description,
    path: `/work/${concept.slug}`,
  })
}

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (project) {
    return (
      <PageShell>
        <PageHero
          eyebrow={project.tag}
          title={project.title}
          description={project.summary}
          crumbs={[{ href: '/work', label: 'Work' }]}
        />
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
         
          <div className="relative mt-8 aspect-[941/625] overflow-hidden rounded-2xl border border-border">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover object-left-top"
              priority
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{project.imageCaption}</p>

          <h2 className="mt-12 text-3xl font-semibold">What it does</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.overview}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            {project.does.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="mt-12 text-3xl font-semibold">How it is built</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: 'h-11 px-5' })}>
              Open the system
            </a>
            <Link href="/work" className={buttonVariants({ variant: 'outline', className: 'h-11 px-5' })}>
              All work
            </Link>
          </div>
        </div>
      </PageShell>
    )
  }

  const concept = getConcept(slug)
  if (!concept) notFound()

  const others = concepts.filter((item) => item.slug !== concept.slug)

  return (
    <PageShell>
      <PageHero
        eyebrow={concept.tag}
        title={concept.title}
        description={concept.summary}
        crumbs={[{ href: '/work', label: 'Work' }]}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <p className="rounded-2xl border border-accent/50 bg-accent/15 p-4 text-sm leading-relaxed text-accent-foreground">
          Concept study. This is an example of the kind of product Muazzam Future Tech designs. It is not a launched client project, it is not a result we are claiming, and it is not affiliated with any company that builds something similar.
        </p>
        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-border">
          <Image
            src={concept.image}
            alt={concept.alt}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
            priority
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Illustrative mockup. Figures and dates in the artwork are samples.</p>

        <h2 className="mt-12 text-3xl font-semibold">The problem this study explores</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{concept.problem}</p>

        <h2 className="mt-12 text-3xl font-semibold">How we would approach it</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          {concept.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="mt-12 text-3xl font-semibold">What a real build would include</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
          {concept.wouldInclude.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/contact" className={buttonVariants({ className: 'h-11 px-5' })}>
            Discuss a real project
          </Link>
          <Link href="/work" className={buttonVariants({ variant: 'outline', className: 'h-11 px-5' })}>
            All concept studies
          </Link>
        </div>

        <h2 className="mt-16 text-2xl font-semibold">Other studies</h2>
        <ul className="mt-4 flex flex-col gap-2">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/work/${item.slug}`} className="font-medium text-primary hover:underline">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  )
}
