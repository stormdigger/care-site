export default function PatientDownloadCTA() {
  return (
    <div className="dl-wrapper">
      <section className="dl-banner">
        <div className="dl-left">
          <h2 className="dl-h2">Your health, your way.<br />Download Arovita today.</h2>
          <div className="dl-trust">
            <div className="dl-trust-item">
              <div className="dl-trust-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              <div>
                <div className="dl-trust-label">Simple</div>
                <div className="dl-trust-sub">Easy to use</div>
              </div>
            </div>
            <div className="dl-trust-item">
              <div className="dl-trust-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <div className="dl-trust-label">Secure</div>
                <div className="dl-trust-sub">End-to-end encrypted</div>
              </div>
            </div>
            <div className="dl-trust-item">
              <div className="dl-trust-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <div>
                <div className="dl-trust-label">Smart</div>
                <div className="dl-trust-sub">Healthcare in your pocket</div>
              </div>
            </div>
          </div>
        </div>
        <div className="dl-right">
          <div className="dl-phone">
            <img src="/images/hand-holding-phone-v3.png" alt="Arovita App" />
          </div>
          <div className="dl-store">
            <a href="https://play.google.com/store/apps/details?id=care.patientapp.arovita&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="dl-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
              <div className="dl-btn-txt">
                <span className="dl-btn-sub">Get it on</span>
                <span className="dl-btn-main">Google Play Store</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
