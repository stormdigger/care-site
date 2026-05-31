import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <div className="hero-wrapper">
      <section className="hero">
        <div className="hero-left">
          <div className="badge"><span className="badge-dot"></span>Launching now in India</div>
          <h1 className="h1">One platform for continuous healthcare.</h1>
          <p className="hero-desc">
            Consult, test, treat and track — for your family's whole health journey. And if you run a hospital, the operating system for it all.
          </p>
          <div className="hero-cta-row">
            <a href="https://play.google.com/store/apps/details?id=care.patientapp.arovita&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="btn-fill">Download the app</a>
            <Link to="/hms-demo" className="btn-ghost">Request HMS Free Demo</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-card">
            <div className="hero-photo-grid">
              <div className="hero-photo-item">
                <img src="/images/teleconsult-phone.png" alt="Tele-Consultation" />
                <div className="hero-photo-label">
                  <span className="hero-photo-label-title">Tele-Consultation</span>
                  <span className="hero-photo-label-sub">Connect to Doctors Instantly</span>
                </div>
              </div>
              <div className="hero-photo-item">
                <img src="/images/nabl-lab-testing.png" alt="Certified lab partners" />
                <div className="hero-photo-label">
                  <span className="hero-photo-label-title">Certified lab partners</span>
                  <span className="hero-photo-label-sub">Hygienic &amp; safety assured testing</span>
                </div>
              </div>
              <div className="hero-photo-item">
                <img src="/images/home-sample-collection.png" alt="Home sample collection" />
                <div className="hero-photo-label">
                  <span className="hero-photo-label-title">Home sample collection</span>
                  <span className="hero-photo-label-sub">Safe pickup at your doorstep</span>
                </div>
              </div>
              <div className="hero-photo-item">
                <img src="/images/hms-control-room.png" alt="Hospital Management System" />
                <div className="hero-photo-label">
                  <span className="hero-photo-label-title">Hospital Management System</span>
                  <span className="hero-photo-label-sub">Healthcare operations made simple</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
