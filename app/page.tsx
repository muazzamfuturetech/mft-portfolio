import { PageShell } from '@/components/page-shell'
import { Agentic } from '@/components/sections/agentic'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { OurStory } from '@/components/sections/our-story'
import { Process } from '@/components/sections/process'
import { Services } from '@/components/sections/services'
import { Work } from '@/components/sections/work'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = pageMetadata({
  title: `${siteConfig.name} | SaaS & Agentic AI Agency`,
  description: siteConfig.description,
  path: '/',
})

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <OurStory />
      <Services />
      <Agentic />
      <Work />
      <Process />
      <Contact />
    </PageShell>
  )
}
