export default function PatientsHero() {
  return (
    <section className="p-hero">
      <div className="p-hero-left">
        <div className="badge"><span className="badge-dot"></span>FOR PATIENTS &amp; FAMILIES</div>
        <h1 className="p-h1">Everything your<br />health needs,<br />in one app.</h1>
        <p className="p-hero-desc">Arovita brings healthcare, records, and support together — so you and your family stay cared for, anytime, anywhere.</p>
        <div className="p-hero-ctas-row">
          <a href="https://play.google.com/store/apps/details?id=care.patientapp.arovita&pcampaignid=web_share" className="btn-dl" target="_blank" rel="noopener noreferrer">Download the app</a>
          <a href="#how-it-works" className="btn-watch" onClick={e => { e.preventDefault(); document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) }}>Watch how it works</a>
        </div>
        <div className="p-hero-trust">
          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
            Trusted by patients
          </div>
          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            Secure &amp; Private
          </div>
          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            Secure integration
          </div>
          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Always available
          </div>
        </div>
      </div>
      <div className="p-hero-visual">
        <div className="blob-bg"></div>
        <div className="hero-photo">
          <img src="/images/family-blob-nobg.png" alt="Family using Arovita" />
        </div>
        <div className="hero-phone">
          <img src="/images/app-phone-hero.png" alt="App interface" />
        </div>
        <div className="fc fc-1">
          <div className="fc-dot" style={{ background: '#10B981' }}></div>
          <div className="fc-text">Expert care, anytime</div>
        </div>
        <div className="fc fc-2">
          <div className="fc-dot"></div>
          <div className="fc-text">Care is on the way</div>
        </div>
      </div>
    </section>
  )
}
