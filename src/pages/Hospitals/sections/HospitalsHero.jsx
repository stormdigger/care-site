import { useDemoModal } from '../../../context/DemoModalContext'
import { Link } from 'react-router-dom'

export default function HospitalsHero() {
  const { open } = useDemoModal()
  return (
    <section className="h-hero">
      <div className="hero-left">
        <div className="hero-badges">
          <div className="hero-badge-1"><span className="badge-dot"></span>AROVITA HMS</div>
          <div className="hero-badge-2">FOR HOSPITALS</div>
        </div>
        <h1 className="h-h1">The operating<br />system<br />for modern<br />hospitals.</h1>
        <p className="h-hero-desc">Beyond the patient app, Arovita builds workflow-driven hospital software — one connected system that runs the front desk, the ward, the lab, the pharmacy and billing, and scales easily from a single clinic to a multi-hospital group.</p>
        <div className="h-hero-ctas-row">
          <button className="btn-watch" onClick={open}>Request HMS Free Demo</button>
        </div>
      </div>
      <div className="h-hero-right">
        <div className="hero-img-mask">
          <img src="/images/hms-doctor-portrait.png" alt="Arovita Doctor" />
        </div>

        {/* Top Stats Float Card */}
        <div className="float-card-top">
          <div className="fc-header">Dashboard</div>
          <div className="fc-stats">
            <div className="fc-stat-block">
              <span className="fc-stat-label">Out-Patients</span>
              <span className="fc-stat-num">1,245</span>
              <span className="fc-stat-trend">+15.5%</span>
            </div>
            <div className="fc-stat-block">
              <span className="fc-stat-label">Appointments</span>
              <span className="fc-stat-num">326</span>
              <span className="fc-stat-trend">+15.5%</span>
            </div>
            <div className="fc-stat-block">
              <span className="fc-stat-label">Admissions</span>
              <span className="fc-stat-num">84</span>
              <span className="fc-stat-trend">+16.4%</span>
            </div>
            <div className="fc-stat-block">
              <span className="fc-stat-label">Revenue</span>
              <span className="fc-stat-num">₹24.8L</span>
              <span className="fc-stat-trend">+13.8%</span>
            </div>
          </div>
          <div className="fc-chart">
            <div className="fc-bar" style={{ height: '40%' }}></div>
            <div className="fc-bar" style={{ height: '55%' }}></div>
            <div className="fc-bar" style={{ height: '45%' }}></div>
            <div className="fc-bar active" style={{ height: '75%' }}></div>
            <div className="fc-bar active" style={{ height: '90%' }}></div>
            <div className="fc-bar active" style={{ height: '100%' }}></div>
            <div className="fc-bar active" style={{ height: '85%' }}></div>
            <div className="fc-bar active" style={{ height: '95%' }}></div>
          </div>
          <div className="fc-dept">
            <div className="fc-dept-row"><span>OPD</span><span className="fc-dept-status">Normal</span></div>
            <div className="fc-dept-row"><span>Pharmacy</span><span className="fc-dept-status">Normal</span></div>
            <div className="fc-dept-row"><span>Laboratory</span><span className="fc-dept-status">Normal</span></div>
            <div className="fc-dept-row"><span>Radiology</span><span className="fc-dept-status">Normal</span></div>
            <div className="fc-dept-row"><span>Nursing</span><span className="fc-dept-status">Normal</span></div>
          </div>
        </div>

        {/* Bottom Menu Float Card */}
        <div className="float-card-bot">
          {[
            { label: 'OPD Registration', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> },
            { label: 'IPD Admission', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
            { label: 'Billing & Insurance', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="15" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg> },
            { label: 'Lab & Diagnostics', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3h6v4l3 8H6l3-8V3z"/></svg> },
            { label: 'Pharmacy', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3h18v4H3z"/><path d="M3 9h18v12H3z"/><path d="M9 9v12"/></svg> },
            { label: 'Reports & Analytics', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
          ].map((item, i) => (
            <div className="fc-menu-item" key={i}>
              <div className="fc-menu-left">
                <div className="fc-menu-ico">{item.icon}</div>
                {item.label}
              </div>
              <div className="fc-menu-arrow">›</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
