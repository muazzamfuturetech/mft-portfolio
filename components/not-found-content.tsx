import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
]

export function NotFoundContent() {
  return (
    <section className="mx-auto flex min-h-[62vh] max-w-xl flex-col justify-center px-4 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">This page is not on the site</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        The address may be mistyped or out of date. These pages are available.
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={buttonVariants({ variant: link.href === '/' ? 'default' : 'outline', className: 'h-10 px-4' })}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
