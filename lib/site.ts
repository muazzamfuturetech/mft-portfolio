const CANONICAL_SITE_URL = 'https://www.muazzamfuturetech.com'

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (!configured) return CANONICAL_SITE_URL

  try {
    const url = new URL(configured)
    if (url.hostname === 'muazzamfuturetech.com') {
      url.hostname = 'www.muazzamfuturetech.com'
    }
    return url.origin
  } catch {
    return CANONICAL_SITE_URL
  }
}

export const siteConfig = {
  name: 'Muazzam Future Tech',
  shortName: 'MFT',
  url: resolveSiteUrl(),
  description:
    'Muazzam Future Tech designs, builds and scales SaaS platforms and autonomous AI agents for startups and enterprises — from first MVP to production-grade automation.',
  email: 'hello@muazzamfuturetech.com',
  meetingInbox: 'info@muazzamfuturetech.com',
  meetingFrom: 'Muazzam Future Tech <meetings@mail.muazzamfuturetech.com>',
  meetingTemplateId: '622ef582-e664-4b97-abfc-e0322e40153c',
  // Placeholder profiles until the real social URLs are available.
  sameAs: [
    'https://www.linkedin.com/company/PLACEHOLDER',
    'https://x.com/PLACEHOLDER',
    'https://github.com/PLACEHOLDER',
  ],
  // Add or adjust SEO keywords here later
  keywords: [
    'Muazzam Future Tech',
    'MFT',
    'software agency',
    'SaaS development',
    'agentic AI',
    'AI agents as a service',
    'custom software development',
    'AI automation',
    'web app development',
    'startup MVP development',
  ],
  nav: [
    { label: 'Our story', href: '#our-story' },
    { label: 'Services', href: '#services' },
    { label: 'Agentic AI', href: '#agentic' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Book a meeting', href: '#contact' },
  ],
}
