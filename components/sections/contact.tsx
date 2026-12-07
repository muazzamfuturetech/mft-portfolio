import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site'
import { MeetingRequestForm } from '@/components/meeting-request-form'

export function Contact({ titleAs = 'h2' }: { titleAs?: 'h1' | 'h2' }) {
  const Title = titleAs
  return (
    <section id="contact" className="bg-secondary/45 py-20 md:py-28" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <MessageCircle className="size-4" aria-hidden="true" /> Let’s talk
          </span>
          <Title id="contact-title" className="text-3xl font-semibold tracking-tight md:text-5xl">Book a meeting</Title>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Choose a date that suits you and tell us what’s on your mind. We’ll follow up by email to arrange the meeting.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="min-w-0 rounded-3xl border border-border bg-background p-5 shadow-sm sm:p-8">
            <MeetingRequestForm />
          </div>
          <aside className="relative min-w-0 overflow-hidden rounded-3xl bg-primary p-7 text-primary-foreground sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground/70">Prefer email?</p>
                <h3 className="mt-3 text-2xl font-semibold">Tell us about your idea.</h3>
                <p className="mt-3 leading-relaxed text-primary-foreground/75">Whether you’re exploring a product, an AI workflow or a new partnership, we’d be glad to hear from you.</p>
              </div>
              <a href={`mailto:${siteConfig.email}?subject=Meeting%20request`} className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 text-sm font-semibold transition-colors hover:bg-primary-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
                <span className="inline-flex min-w-0 items-center gap-3"><Mail className="size-4 shrink-0" aria-hidden="true" /><span className="truncate">{siteConfig.email}</span></span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="border-t border-primary-foreground/20 pt-5 text-sm leading-relaxed text-primary-foreground/70">Your details and any uploaded file are emailed to us and used only to respond to your request. See the <a href="/privacy" className="underline">Privacy Policy</a>.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
