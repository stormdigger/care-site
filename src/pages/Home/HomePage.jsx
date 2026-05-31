import '../../styles/home.css'
import HeroSection from './sections/HeroSection'
import ServicesSection from './sections/ServicesSection'
import SpecialtiesSection from './sections/SpecialtiesSection'
import HMSSection from './sections/HMSSection'
import EcosystemSection from './sections/EcosystemSection'
import InsightsSection from './sections/InsightsSection'
import CTACardsSection from './sections/CTACardsSection'
import ABHASection from './sections/ABHASection'
import FinalCTASection from './sections/FinalCTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <SpecialtiesSection />
      <HMSSection />
      <EcosystemSection />
      <InsightsSection />
      <CTACardsSection />
      <ABHASection />
      <FinalCTASection />
    </>
  )
}
