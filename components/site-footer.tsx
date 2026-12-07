import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/lib/site'

const explore = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link href="/" aria-label="Muazzam Future Tech home">
            <Image
              src="/images/mft-logo.webp"
              alt="Muazzam Future Tech"
              width={960}
              height={330}
              className="h-14 w-auto"
            />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={`mailto:${siteConfig.email}`} className="text-sm font-medium text-primary hover:underline">
            {siteConfig.email}
          </a>
        </div>
        {siteConfig.social.length > 0 && (
          <ul className="flex flex-wrap gap-4" aria-label="Social profiles">
            {siteConfig.social.map((profile) => (
              <li key={profile.href}>
                <a href={profile.href} className="text-sm text-muted-foreground hover:text-primary" rel="noreferrer" target="_blank">
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-col gap-2 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            {`© ${new Date().getFullYear()} ${siteConfig.name}. Technology initiative of ${siteConfig.charity.workingName}, charity no. ${siteConfig.charity.number}.`}
          </p>
          <p>England and Wales</p>
        </div>
      </div>
    </footer>
  )
}
