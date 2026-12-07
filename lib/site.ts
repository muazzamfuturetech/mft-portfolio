const CANONICAL_SITE_URL = 'https://muazzamfuturetech.com'

function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (!configured) return CANONICAL_SITE_URL

  try {
    const url = new URL(configured)
    if (url.hostname === 'www.muazzamfuturetech.com') {
      url.hostname = 'muazzamfuturetech.com'
    }
    return url.origin.replace(/\/+$/, '')
  } catch {
    return CANONICAL_SITE_URL
  }
}

export type SocialProfile = {
  label: string
  href: string
}

export const siteConfig = {
  name: 'Muazzam Future Tech',
  shortName: 'MFT',
  url: resolveSiteUrl(),
  description:
    'Muazzam Future Tech designs, builds and scales SaaS platforms and autonomous AI agents for startups and enterprises — from first MVP to production-grade automation.',
  email: 'muazzamfuturetech@gmail.com',
  meetingInbox: 'muazzamfuturetech@gmail.com',
  meetingFrom: 'Muazzam Future Tech <meetings@mail.muazzamfuturetech.com>',
  meetingTemplateId: '622ef582-e664-4b97-abfc-e0322e40153c',
  // Add a profile here only after the account exists. Empty means it is omitted
  // from the page and from the structured data Google reads.
  social: [] as SocialProfile[],
  charity: {
    legalName: 'Cpt. Muazzam Ali Shaheed Welfare Foundation',
    workingName: 'Muazzam Foundation',
    number: '1213256',
    addressLines: ['6 Firth Park Crescent', 'Sheffield', 'S5 6HE', 'United Kingdom'],
  },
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
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Agentic AI', href: '/services/agentic-ai' },
    { label: 'Work', href: '/work' },
    { label: 'Contact', href: '/contact' },
  ],
}

/** Absolute URL with no trailing slash. The homepage is the bare origin. */
export function absoluteUrl(path = '/') {
  if (path === '/' || path === '') return siteConfig.url
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.url}${normalized.replace(/\/+$/, '')}`
}
