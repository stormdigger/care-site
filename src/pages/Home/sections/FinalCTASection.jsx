import { useDemoModal } from '../../../context/DemoModalContext'
import { Link } from 'react-router-dom'

export default function FinalCTASection() {
  const { open } = useDemoModal()
  return (
    <section className="final-cta">
      <h2>Health is a relationship.<br />Let's build yours.</h2>
      <p>Whether you're caring for your family or running a hospital — Arovita is one platform for the whole journey.</p>
      <div className="final-cta-btns">
        <a href="https://play.google.com/store/apps/details?id=care.patientapp.arovita&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="btn-fill">Download the app</a>
        <Link to="/hms-demo" className="btn-ghost">Request HMS demo</Link>
      </div>
    </section>
  )
}
