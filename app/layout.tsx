import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Sora } from 'next/font/google'
import { siteConfig } from '@/lib/site'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: `${siteConfig.name} | SaaS & Agentic AI Agency`,
    description: siteConfig.description,
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Muazzam Future Tech, SaaS and agentic AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | SaaS & Agentic AI Agency`,
    description: siteConfig.description,
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#2340b0',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/mft-logo.webp`,
  image: `${siteConfig.url}/images/og-image.jpg`,
  email: siteConfig.email,
  description: siteConfig.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6 Firth Park Crescent',
    addressLocality: 'Sheffield',
    postalCode: 'S5 6HE',
    addressCountry: 'GB',
  },
  parentOrganization: {
    '@type': 'NGO',
    name: siteConfig.charity.legalName,
    alternateName: siteConfig.charity.workingName,
    identifier: siteConfig.charity.number,
  },
  knowsAbout: ['SaaS Development', 'Agentic AI', 'AI Agents', 'Custom Software', 'Cloud Engineering'],
}

if (siteConfig.social.length > 0) {
  jsonLd.sameAs = siteConfig.social.map((profile) => profile.href)
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
