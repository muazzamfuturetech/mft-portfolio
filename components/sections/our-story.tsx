import Link from 'next/link'
import { ArrowUpRight, HeartHandshake, Lightbulb, Sparkles } from 'lucide-react'

const milestones = [
  { year: '1998', title: 'A foundation built on service', detail: 'Muazzam Foundation was established in memory of Cpt. Muazzam Ali Shaheed by Dr. Yousaf Akhtar.' },
  { year: 'Today', title: 'The same purpose, new possibilities', detail: 'Muazzam Future Tech carries that spirit into technology—building thoughtful digital products and AI systems for a changing world.' },
]

export function OurStory() {
  return (
    <section id="our-story" className="relative overflow-hidden border-y border-border/70 bg-secondary/45 py-20 md:py-28" aria-labelledby="story-title">
      <div className="pointer-events-none absolute -right-24 top-10 size-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <HeartHandshake className="size-4" aria-hidden="true" /> Our roots
          </span>
          <h2 id="story-title" className="max-w-xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Technology with a <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">human purpose.</span>
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Muazzam Future Tech is a technology-focused branch of Muazzam Foundation. The Foundation began with a commitment to serve people with dignity; MFT brings that same people-first spirit to software, SaaS and AI.
          </p>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            We believe useful technology should do more than look impressive. It should make meaningful work easier, open up opportunity and help organisations build a better future for the people they serve.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Read our story <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="https://muazzamfoundation.com/about-us"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-primary/25 bg-background px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Muazzam Foundation <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative rounded-3xl border border-border bg-background p-6 shadow-sm md:p-8">
          <div className="mb-7 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Sparkles className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-semibold">One foundation. A continuing purpose.</p>
              <p className="text-sm text-muted-foreground">A story of service, carried forward.</p>
            </div>
          </div>
          <ol className="relative flex flex-col gap-7 before:absolute before:bottom-2 before:left-[11px] before:top-2 before:w-px before:bg-border" aria-label="Muazzam Foundation and MFT timeline">
            {milestones.map((milestone, index) => (
              <li key={milestone.year} className="relative flex gap-4">
                <span className={`relative z-10 mt-1 flex size-6 shrink-0 items-center justify-center rounded-full ring-4 ring-background ${index === 0 ? 'bg-accent' : 'bg-primary'}`} aria-hidden="true">
                  <span className="size-2 rounded-full bg-background" />
                </span>
                <div className="pb-1">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{milestone.year}</span>
                  <h3 className="mt-1 text-lg font-semibold">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{milestone.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex items-center gap-3 rounded-2xl bg-secondary/70 p-4">
            <Lightbulb className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-muted-foreground">A shared belief: innovation matters most when it improves lives.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
