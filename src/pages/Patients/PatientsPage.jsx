import '../../styles/patients.css'
import PatientsHero from './sections/PatientsHero'
import PatientServices from './sections/PatientServices'
import PatientTrustBar from './sections/PatientTrustBar'
import PatientBetterCare from './sections/PatientBetterCare'
import PatientHowItWorks from './sections/PatientHowItWorks'
import PatientDownloadCTA from './sections/PatientDownloadCTA'

export default function PatientsPage() {
  return (
    <main className="patients-main">
      <PatientsHero />
      <PatientServices />
      <PatientTrustBar />
      <PatientBetterCare />
      <PatientHowItWorks />
      <PatientDownloadCTA />
    </main>
  )
}
