import type { Metadata } from 'next'
import { Inter, Sora } from 'next/font/google'
import { NotFoundContent } from '@/components/not-found-content'
import { PageShell } from '@/components/page-shell'
import { siteConfig } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { absolute: `Page not found | ${siteConfig.name}` },
  description: 'The page you requested is not on the Muazzam Future Tech website.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="antialiased">
        <PageShell>
          <NotFoundContent />
        </PageShell>
      </body>
    </html>
  )
}
