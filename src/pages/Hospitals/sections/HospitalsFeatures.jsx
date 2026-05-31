export default function HospitalsFeatures() {
  const features = [
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>, style: { background: '#E8F5EE', color: '#1C4A3B' }, title: 'EMR / EHR', desc: 'A unified clinical record across every visit, department and doctor.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, style: { background: '#EFF6FF', color: '#2563EB' }, title: 'OPD & IPD', desc: 'Registration, queues, bed allotment and ward transfers in one flow.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>, style: { background: '#FEF9EE', color: '#D97706' }, title: 'Billing & Revenue', desc: 'Transparent billing, insurance/TPA and settlement, fully auditable.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3h6v4l3 8a3 3 0 0 1-2.8 4H8.8A3 3 0 0 1 6 15l3-8V3z"/></svg>, style: { background: '#F5F3FF', color: '#7C3AED' }, title: 'Diagnostics & LIS', desc: 'Lab orders, sample tracking and results wired into the patient chart.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3h18v4H3z"/><path d="M3 7v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V7"/><path d="M12 11v6M9 14h6"/></svg>, style: { background: '#F0FDF4', color: '#16A34A' }, title: 'Pharmacy Integration', desc: 'In-hospital dispensing, stock management connected to prescriptions.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="9" height="14" rx="1"/><rect x="13" y="7" width="9" height="14" rx="1"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>, style: { background: '#FFF0F0', color: '#DC2626' }, title: 'Multi-Hospital Scale', desc: 'Role-based access, branch analytics and central control across sites.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>, style: { background: '#F0F9FF', color: '#0369A1' }, title: 'Modular HMS', desc: 'Pick and choose exactly what you need with APIs to connect custom tools.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, style: { background: '#F4F4F5', color: '#52525B' }, title: 'Specialty Management', desc: 'Custom templates for IVF, Derma, Ophthalmology, Oncology and more.' },
  ]

  return (
    <section className="features-section">
      <div className="feat-badge-top"><span className="badge-dot"></span>BUILT FOR SCALE &amp; MANAGEMENT</div>
      <h2 className="feat-h2">One platform. <span style={{ color: 'var(--green)' }}>Every hospital need.</span></h2>
      <div className="hosp-features-grid">
        {features.map((f, i) => (
          <div className="feat-card" key={i}>
            <div className="feat-icon" style={f.style}>{f.icon}</div>
            <div className="feat-title">{f.title}</div>
            <div className="feat-desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
