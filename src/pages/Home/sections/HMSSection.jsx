import { Link } from 'react-router-dom'

export default function HMSSection() {
  return (
    <section className="hms-section">
      <div className="badge" style={{ marginBottom: '24px', border: '1px solid var(--border)' }}>
        <span className="badge-dot"></span>Arovita HMS - For hospitals
      </div>
      <div className="section-header">
        <h2>The operating system for Every hospitals.</h2>
        <p>Beyond the patient app, Arovita builds workflow-driven hospital software — one connected system that runs the front desk, the ward, the lab, the pharmacy and billing, and scales cleanly from a single clinic to a multi-hospital group.</p>
      </div>

      <img
        src="/Group 1000002889.png"
        alt="Arovita HMS Diagram"
        style={{ display: 'block', maxWidth: '1100px', width: '100%', margin: '0 auto 64px' }}
      />

      <Link to="/hms-demo" className="btn-fill" style={{ background: '#1C4A3B', marginTop: '10px' }}>
        Request your Free demo now &rarr;
      </Link>
    </section>
  )
}
