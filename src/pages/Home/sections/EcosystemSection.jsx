export default function EcosystemSection() {
  return (
    <section className="eco-section">
      <div className="eco-header">
        <div className="badge" style={{ border: '1px solid var(--border)', marginBottom: '24px' }}>
          <span className="badge-dot"></span>The Long View
        </div>
        <h2>One connected healthcare ecosystem for India.</h2>
        <p>We're building the layer that links every part of care — so a patient, a doctor, a diagnostic lab, a pharmacy and a hospital all work from the same continuous health story.</p>
      </div>

      <div className="eco-diagram-container">
        <div className="eco-box"></div>
        <div className="eco-node" style={{ top: '60px', left: '50%', transform: 'translate(-50%, -50%)' }}>Patients</div>
        <div className="eco-node" style={{ top: '50%', left: '160px', transform: 'translate(-50%, -50%)' }}>Hospitals</div>
        <div className="eco-node" style={{ top: '50%', right: '160px', transform: 'translate(50%, -50%)' }}>Doctors</div>
        <div className="eco-node" style={{ bottom: '60px', left: '30%', transform: 'translate(-50%, 50%)' }}>Diagnostics</div>
        <div className="eco-node" style={{ bottom: '60px', right: '30%', transform: 'translate(50%, 50%)' }}>Pharmacy</div>
        <div className="eco-center">
          <h3>Arovita</h3>
          <p>Connected layer</p>
        </div>
      </div>

      {/* Mobile fallback */}
      <div className="eco-mobile">
        <div className="eco-mobile-item">Patients</div>
        <div className="eco-mobile-item">Hospitals</div>
        <div className="eco-mobile-item">Doctors</div>
        <div className="eco-mobile-item">Diagnostics</div>
        <div className="eco-mobile-item">Pharmacy</div>
        <div className="eco-mobile-center-txt">↓ All connected through Arovita ↓</div>
      </div>

      <div className="pillars">
        <div className="pillar">
          <div className="pillar-num">01</div>
          <h4>Continuous, not episodic</h4>
          <p>Care that follows the patient across every visit, test and refill — not a series of disconnected appointments.</p>
        </div>
        <div className="pillar">
          <div className="pillar-num">02</div>
          <h4>Prevention over cure</h4>
          <p>Using the connected record to catch risk early and keep people well, not just treat them when sick.</p>
        </div>
        <div className="pillar">
          <div className="pillar-num">03</div>
          <h4>Digitising Indian healthcare</h4>
          <p>From neighbourhood clinics to hospital groups — bringing every provider onto one interoperable, Secure integration fabric.</p>
        </div>
      </div>
    </section>
  )
}
