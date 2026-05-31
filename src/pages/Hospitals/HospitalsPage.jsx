import '../../styles/hospitals.css'
import HospitalsHero from './sections/HospitalsHero'
import HospitalsFeatures from './sections/HospitalsFeatures'
import HospitalsWhyStrip from './sections/HospitalsWhyStrip'
import HospitalsAllInOne from './sections/HospitalsAllInOne'
import HospitalsCTA from './sections/HospitalsCTA'

export default function HospitalsPage() {
  return (
    <main className="hospitals-main">
      <HospitalsHero />
      <HospitalsFeatures />
      <HospitalsWhyStrip />
      <HospitalsAllInOne />
      <HospitalsCTA />
    </main>
  )
}
