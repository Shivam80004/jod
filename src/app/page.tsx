import { HeroSection } from '@/components/home/HeroSection'
import { StatsSection } from '@/components/home/StatsSection'
import { ProductsOverview } from '@/components/home/ProductsOverview'
import { WhyJODSection } from '@/components/home/WhyJODSection'
import { ProcessSection } from '@/components/home/ProcessSection'
import { CertificationsSection } from '@/components/home/CertificationsSection'
import { CTASection } from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* <StatsSection /> */}
      <ProductsOverview />
      <WhyJODSection />
      <ProcessSection />
      <CertificationsSection />
      <CTASection />
    </>
  )
}
