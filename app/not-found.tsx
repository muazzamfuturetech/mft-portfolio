import type { Metadata } from 'next'
import { NotFoundContent } from '@/components/not-found-content'
import { PageShell } from '@/components/page-shell'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: `Page not found | ${siteConfig.name}` },
  description: 'The page you requested is not on the Muazzam Future Tech website.',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <PageShell>
      <NotFoundContent />
    </PageShell>
  )
}
