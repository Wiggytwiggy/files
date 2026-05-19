import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { Marquee } from '@/components/Marquee'
import { AimsSection } from '@/components/AimsSection'
import { FoundationsSection } from '@/components/FoundationsSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { SeriesSection } from '@/components/SeriesSection'
import { CollaborationSection } from '@/components/CollaborationSection'
import { QuoteSection } from '@/components/QuoteSection'
import { TestingSection } from '@/components/TestingSection'
import { EthicsSection } from '@/components/EthicsSection'
import { StatusSection } from '@/components/StatusSection'
import { Footer } from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <AimsSection />
        <FoundationsSection />
        <Marquee reverse />
        <FeaturesSection />
        <SeriesSection />
        <CollaborationSection />
        <QuoteSection />
        <TestingSection />
        <EthicsSection />
        <StatusSection />
      </main>
      <Footer />
    </>
  )
}
