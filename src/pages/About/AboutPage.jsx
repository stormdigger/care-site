import '../../styles/about.css'
import AboutHero from './sections/AboutHero'
import AboutValuesStrip from './sections/AboutValuesStrip'
import AboutWhoWeAre from './sections/AboutWhoWeAre'
import AboutMission from './sections/AboutMission'
import AboutCoreValues from './sections/AboutCoreValues'
import AboutCommitments from './sections/AboutCommitments'
import AboutFounder from './sections/AboutFounder'

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutValuesStrip />
      <AboutWhoWeAre />
      <AboutMission />
      <AboutCoreValues />
      <AboutCommitments />
      <AboutFounder />
    </main>
  )
}
