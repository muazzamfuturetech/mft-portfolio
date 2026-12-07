import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Terms | ${siteConfig.name}`,
  description:
    'Terms for using the Muazzam Future Tech website, including meeting requests, file uploads and concept studies.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Terms"
        title="Terms of use"
        description="These terms cover use of this website. A paid project is covered by a separate written agreement, not by sending the meeting form."
      />
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <p className="text-sm text-muted-foreground">Last updated 7 December 2026</p>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Who these terms are with</h2>
          <p>
            This website is published by Muazzam Future Tech, the technology initiative of {siteConfig.charity.legalName} (charity number {siteConfig.charity.number}), registered office {siteConfig.charity.addressLines.join(', ')}.
          </p>
          <p>
            Questions about these terms: <a className="font-medium text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Using the site</h2>
          <p>
            You may browse the site and send a meeting request for a lawful purpose. You may not attempt to break, overload or misuse the site, upload malware, or use the content to pretend that a concept study is a client project.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Meeting requests are not a contract</h2>
          <p>
            Sending the form, or emailing us, is an enquiry. It does not book a meeting, start a project, or create a contract. A meeting is confirmed only when we reply to agree a time. Paid work starts only when both sides have agreed a written scope and terms.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Files you upload</h2>
          <p>
            If you attach a file, you confirm that you have the right to send it to us and that it does not contain unlawful material. Do not upload another person’s confidential or special-category information unless you are allowed to. We use the file only to understand your request, as described in the <Link href="/privacy" className="font-medium text-primary hover:underline">Privacy Policy</Link>.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Concept studies</h2>
          <p>
            Pages marked as concept studies are examples of the kind of product we design. They are not case studies, not client results, and not endorsements. Sample figures in the images are placeholder art. Any resemblance to a real product is unintended.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Intellectual property</h2>
          <p>
            The text, design, logo and images on this site belong to Muazzam Future Tech or its licensors. You may not copy them for your own product or marketing without written permission. You keep the rights in files you send us. You give us permission to store and read those files so we can reply.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Liability</h2>
          <p>
            The site is general information. It is not technical, legal or financial advice, and concept studies are not a specification you should build from without talking to us. We do not exclude liability for death or personal injury caused by negligence, or for fraud. Subject to that, we are not liable for loss arising from use of the website, reliance on its content, or a meeting request that we decline or cannot answer.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Law</h2>
          <p>
            These terms are governed by the law of England and Wales. The courts of England and Wales will hear disputes, without limiting any rights you have as a consumer to bring a claim in your home courts.
          </p>
        </section>

        <section className="mt-10 space-y-3 leading-relaxed text-muted-foreground">
          <h2 className="text-2xl font-semibold text-foreground">Changes</h2>
          <p>
            We may update these terms by posting a new version on this page. The new version applies to use of the site after the date at the top.
          </p>
        </section>
      </article>
    </PageShell>
  )
}
