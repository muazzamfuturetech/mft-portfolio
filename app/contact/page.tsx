import { Contact } from '@/components/sections/contact'
import { PageShell } from '@/components/page-shell'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `Contact | ${siteConfig.name}`,
  description:
    'Book a meeting with Muazzam Future Tech. Tell us about a SaaS product or an AI workflow and we will reply by email.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <PageShell>
      <Contact titleAs="h1" />
    </PageShell>
  )
}
