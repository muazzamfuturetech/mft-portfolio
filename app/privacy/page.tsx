import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Privacy Policy | ${siteConfig.name}`,
  description:
    'How Muazzam Future Tech collects, uses and keeps personal information sent through this website, including meeting requests and file uploads.',
  path: '/privacy',
})

export default function PrivacyPage() {
  const address = siteConfig.charity.addressLines.join(', ')

  return (
    <PageShell>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        description="This policy explains what this website collects when you write to us, why we use it, and the rights you have under UK data protection law."
      />
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
        <p className="text-sm text-muted-foreground">Last updated 7 December 2026</p>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Who we are</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>
              This website is published by Muazzam Future Tech, the technology initiative of {siteConfig.charity.legalName} (working name {siteConfig.charity.workingName}), a charity registered in England and Wales, number {siteConfig.charity.number}.
            </p>
            <p>Registered office: {address}.</p>
            <p>
              For privacy questions, email <a className="font-medium text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
            <p>
              If Muazzam Future Tech is later registered as its own company, this page will name that company as the controller. Until then, the charity named above is the organisation responsible for personal information collected through this site.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">What we collect</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>If you use the meeting form, we collect:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>your email address</li>
              <li>a date you say works for a meeting</li>
              <li>the message you write</li>
              <li>a file, if you choose to attach one (PDF, Word, text or an image, up to 5 MB)</li>
            </ul>
            <p>
              Please do not send special-category information (such as health, religion or biometric data) or another person’s confidential information unless you have a proper reason and their permission.
            </p>
            <p>
              The site host may also keep technical logs, such as IP address, browser type and the page requested, for security and troubleshooting. In production we use Vercel Web Analytics, which counts visits in aggregate and does not use advertising cookies.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Why we use it</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>We use the form details to read your request and reply, and to arrange a meeting if we both want one. The lawful bases are:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>steps you asked us to take before a possible contract, and</li>
              <li>our legitimate interest in responding to messages sent to us and keeping a record of that correspondence.</li>
            </ul>
            <p>
              We do not sell personal information. We do not use it for advertising profiles, and we do not make solely automated decisions that produce legal effects.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Who receives it</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>A meeting request is emailed to {siteConfig.email}. The organisations that process it on our behalf are:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Resend, which delivers the email</li>
              <li>Google, because that inbox is a Gmail account</li>
              <li>Vercel, which hosts the website and provides the analytics described above</li>
            </ul>
            <p>
              Some of these providers process information outside the United Kingdom. Where they do, the transfer relies on the safeguards they offer under UK data protection law, such as an adequacy regulation or the UK International Data Transfer Agreement.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">How long we keep it</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>
              Enquiry emails and attachments are kept for up to 24 months after our last message about that request, then deleted, unless the conversation becomes a contract. Records needed for a contract, or for tax and accounting, are kept for up to six years after the contract ends. Host logs are kept for the shorter period set by the host.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Your rights</h2>
          <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
            <p>
              You can ask for a copy of your personal information, ask us to correct it, erase it, restrict it, or object to our use of it, and you can ask for information you provided to be sent to you or another service in a portable form. We may need to keep some records where the law requires it.
            </p>
            <p>
              Write to <a className="font-medium text-primary hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. You can also complain to the Information Commissioner’s Office at <a className="font-medium text-primary hover:underline" href="https://ico.org.uk" target="_blank" rel="noreferrer">ico.org.uk</a>.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Children</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This website is not aimed at children. We do not knowingly collect personal information from anyone under 13. If you believe we have, email us and we will delete it.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Cookies</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The meeting form does not set a tracking cookie. Vercel Web Analytics is designed to run without advertising cookies. If that changes, we will update this policy and ask for consent where UK law requires it.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Changes</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We will post any change on this page and update the date at the top. The <Link href="/terms" className="font-medium text-primary hover:underline">Terms</Link> cover use of the website itself.
          </p>
        </section>
      </article>
    </PageShell>
  )
}
