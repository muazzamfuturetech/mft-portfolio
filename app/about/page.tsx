import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { buttonVariants } from '@/components/ui/button'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `About | ${siteConfig.name}`,
  description:
    'Muazzam Future Tech is the technology initiative of Muazzam Foundation, a charity registered in England and Wales. We build SaaS products and AI systems.',
  path: '/about',
})

const milestones = [
  {
    year: '1998',
    title: 'A foundation built on service',
    detail: 'Muazzam Foundation was established in memory of Cpt. Muazzam Ali Shaheed by Dr. Yousaf Akhtar.',
  },
  {
    year: 'Today',
    title: 'The same purpose, applied to software',
    detail:
      'Muazzam Future Tech carries that people-first brief into SaaS products and AI systems for organisations that need software they can trust.',
  },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="About Muazzam Future Tech"
        description="We are the technology initiative of a UK charity. The studio designs and builds SaaS products and AI systems, and it publishes a client’s name only when that client has agreed."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            Muazzam Future Tech is a technology-focused branch of {siteConfig.charity.workingName}. The foundation began with a commitment to serve people with dignity. MFT brings that same standard to software: useful products, plain language, and no claims we cannot show.
          </p>
          <p>
            The registered charity is {siteConfig.charity.legalName}, number {siteConfig.charity.number}, in England and Wales. Its registered office is {siteConfig.charity.addressLines.join(', ')}.
          </p>
        </div>

        <ol className="mt-12 flex flex-col gap-8 border-l border-border pl-6">
          {milestones.map((milestone) => (
            <li key={milestone.year}>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{milestone.year}</p>
              <h2 className="mt-1 text-2xl font-semibold">{milestone.title}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{milestone.detail}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-14 text-3xl font-semibold">What we do</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          The practice is software. We take products from a first MVP to a SaaS platform, and we design AI agents for support and operations where an agent is the right tool. Design, engineering and the release path sit with one team. The service pages describe each offer in full.
        </p>
        <p className="mt-4">
          <Link href="/services" className="font-semibold text-primary hover:underline">
            See the services
          </Link>
        </p>

        <h2 className="mt-14 text-3xl font-semibold">Client stories and the team</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
          <p>
            Named clients, logos, testimonials and result figures will appear here only with permission. Until then, the work section shows concept studies, labelled as concepts, so the site does not borrow another company’s product or invent a track record.
          </p>
          <p>
            Team profiles are not listed yet. They will be added when the people doing the work are ready to be named, with a real photo and a real role. A stock portrait would not make the studio more trustworthy.
          </p>
        </div>

        <h2 className="mt-14 text-3xl font-semibold">How an engagement runs</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          A project starts with a conversation, then a written scope. You see the work on a staging URL, in weekly demos, and in a repository your organisation owns. Paid work is covered by a separate agreement. Sending the form on this website does not create that agreement.
        </p>
        <p className="mt-4">
          <Link href="/#process" className="font-semibold text-primary hover:underline">
            Read the four-step process
          </Link>
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/contact" className={buttonVariants({ className: 'h-11 px-5' })}>
            Book a conversation
          </Link>
          <Link
            href="https://muazzamfoundation.com/about-us"
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: 'outline', className: 'h-11 px-5' })}
          >
            Muazzam Foundation
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
