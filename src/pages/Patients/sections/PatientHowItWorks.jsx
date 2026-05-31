const Arrow = () => (
  <div className="how-arrow">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  </div>
)

export default function PatientHowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="how-badge">
        <span className="badge-dot" style={{ background: 'var(--orange)' }}></span>HOW IT WORKS
      </div>
      <div className="how-steps">

        <div className="how-step">
          <div className="how-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </div>
          <div>
            <div className="how-title">Download the app</div>
            <div className="how-desc">Install Arovita from Play Store or App Store</div>
          </div>
        </div>

        <Arrow />

        <div className="how-step">
          <div className="how-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
              <path d="M12 11v4M10 13h4"/>
            </svg>
          </div>
          <div>
            <div className="how-title">Sign up</div>
            <div className="how-desc">Create your account in just a few steps</div>
          </div>
        </div>

        <Arrow />

        <div className="how-step">
          <div className="how-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
          </div>
          <div>
            <div className="how-title">Choose a service</div>
            <div className="how-desc">Pick the service that you need</div>
          </div>
        </div>

        <Arrow />

        <div className="how-step">
          <div className="how-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          <div>
            <div className="how-title">Connect &amp; get care</div>
            <div className="how-desc">Consult a doctor — we've got you</div>
          </div>
        </div>

        <Arrow />

        <div className="how-step">
          <div className="how-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
          <div>
            <div className="how-title">Stay healthy</div>
            <div className="how-desc">Manage your health with ease</div>
          </div>
        </div>

      </div>
    </section>
  )
}
