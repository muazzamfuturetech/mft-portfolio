import Link from 'next/link'

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
}: {
  eyebrow?: string
  title: string
  description: string
  crumbs?: { href: string; label: string }[]
}) {
  return (
    <section className="border-b border-border bg-secondary/45 py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href={crumb.href} className="hover:text-primary">
                  {crumb.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              <span className="text-foreground">{title}</span>
            </li>
          </ol>
        </nav>
        {eyebrow && (
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
        )}
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </section>
  )
}
