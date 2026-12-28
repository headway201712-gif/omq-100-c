import { ContactSection } from '@/components/contact-section'
import { FaqSection } from '@/components/faq-section'
import { HeroSection } from '@/components/hero-section'
import { SavingsBanner } from '@/components/savings-banner'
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
        <SavingsBanner />
        <ResourcesSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileCta />
    </SiteInteractionsProvider>
  )
}
