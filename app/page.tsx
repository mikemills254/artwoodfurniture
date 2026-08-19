import { SiteHeader } from '@/components/sections/site-header'
import { Hero } from '@/components/sections/hero'
import { Manifesto } from '@/components/sections/manifesto'
import { Materials } from '@/components/sections/materials'
import { Work } from '@/components/sections/work'
import { Process } from '@/components/sections/process'
import { Testimonials } from '@/components/sections/testimonials'
import { Visit } from '@/components/sections/visit'
import { SiteFooter } from '@/components/sections/site-footer'

export default function Page() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <Hero />
      <Manifesto />
      <Materials />
      <Work />
      <Process />
      <Testimonials />
      <Visit />
      <SiteFooter />
    </main>
  )
}
