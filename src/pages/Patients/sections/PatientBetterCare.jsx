export default function PatientBetterCare() {
  return (
    <section className="better-section">
      <div className="better-left">
        <div className="better-badge">
          <span className="badge-dot" style={{ background: 'var(--orange)' }}></span>WHY CHOOSE AROVITA
        </div>
        <h2 className="better-h2">Better care.<br />Smarter<br />experience.</h2>
        {[
          'All your health needs in one secure app',
          'Save time with quick booking & teleconsults',
          'Access your reports and history anytime',
          'Get medicine delivered to your doorstep',
          'Care for your entire family, in one place',
        ].map((txt, i) => (
          <div className="better-check" key={i}>
            <div className="b-check-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div className="b-check-txt">{txt}</div>
          </div>
        ))}
      </div>

      <div className="better-center">
        <div className="better-phone">
          <img src="/images/app-phone-hero.png" alt="Arovita Mobile App" />
        </div>
      </div>

      <div className="better-right">
        <div className="better-doc">
          <img src="/images/doctor-lady-tablet.png" alt="Doctor" />
        </div>
        <div className="better-pills">
          <div className="b-pill">
            <div className="b-pill-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <div>
              <div className="b-pill-txt">Quick appointments</div>
              <div className="b-pill-sub">Book in minutes</div>
            </div>
          </div>
          <div className="b-pill">
            <div className="b-pill-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <div>
              <div className="b-pill-txt">Trusted doctors</div>
              <div className="b-pill-sub">Experienced &amp; verified</div>
            </div>
          </div>
          <div className="b-pill">
            <div className="b-pill-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <div>
              <div className="b-pill-txt">Secure &amp; private</div>
              <div className="b-pill-sub">Your data, always safe</div>
            </div>
          </div>
          <div className="b-pill">
            <div className="b-pill-ico" style={{ background: '#FEF3C7', color: '#D97706' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div>
              <div className="b-pill-txt">Family care</div>
              <div className="b-pill-sub">For you &amp; your loved ones</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
