import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import DemoModal from './components/DemoModal'
import { DemoModalProvider, useDemoModal } from './context/DemoModalContext'
import HomePage from './pages/Home/HomePage'
import AboutPage from './pages/About/AboutPage'
import PatientsPage from './pages/Patients/PatientsPage'
import HospitalsPage from './pages/Hospitals/HospitalsPage'
import HmsDemoPage from './pages/HmsDemo/HmsDemoPage'
import TermsPage from './pages/Legal/TermsPage'
import PrivacyPolicyPage from './pages/Legal/PrivacyPolicyPage'
import RefundPolicyPage from './pages/Legal/RefundPolicyPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppInner() {
  const { isOpen, close } = useDemoModal()
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/hospitals" element={<HospitalsPage />} />
        <Route path="/hms-demo" element={<HmsDemoPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
      </Routes>
      <Footer />
      <DemoModal isOpen={isOpen} onClose={close} />
    </>
  )
}

export default function App() {
  return (
    <DemoModalProvider>
      <AppInner />
    </DemoModalProvider>
  )
}
