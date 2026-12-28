import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { ResourcesSection } from '@/components/resources-section'
import { MobileCta, SiteFooter, SiteHeader } from '@/components/site-chrome'
import { SiteInteractionsProvider } from '@/components/site-interactions'
import { WhySection } from '@/components/why-section'

export default function Page() {
  return (
    <SiteInteractionsProvider>
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <WhySection />
        <ResourcesSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileCta />
    </SiteInteractionsProvider>
  )
}
