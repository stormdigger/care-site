import '../../styles/hms-demo.css'
import HmsDemoHero from './sections/HmsDemoHero'
import HmsDemoPlatform from './sections/HmsDemoPlatform'
import HmsDemoGlance from './sections/HmsDemoGlance'
import HmsDemoActionBanner from './sections/HmsDemoActionBanner'

export default function HmsDemoPage() {
  return (
    <main className="hms-demo-main">
      <HmsDemoHero />
      <HmsDemoPlatform />
      <HmsDemoGlance />
      <HmsDemoActionBanner />
    </main>
  )
}
