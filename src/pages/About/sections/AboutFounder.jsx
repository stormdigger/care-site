export default function AboutFounder() {
  return (
    <section className="founder-section">

      <div className="founder-img-wrap">
        <div className="founder-avatar">
          <div className="founder-avatar-inner">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
              <circle cx="32" cy="22" r="13" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
              <path d="M8 56c0-13.255 10.745-24 24-24s24 10.745 24 24" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      <div className="founder-main">
        <div className="founder-name">Karthik Jagadeesh</div>
        <div className="founder-role">Founder &amp; CEO</div>
        <p className="founder-quote">"Arovita was born from a simple idea — that no one should struggle to get the care they need, when they need it."</p>
        <div className="founder-sig">— Karthik Jagadeesh</div>
      </div>

      <div className="founder-cards">
        <div className="founder-card">
          <div className="founder-card-ico" style={{ background: '#FFF1F2', color: '#E11D48' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </div>
          <div>
            <div className="founder-card-title">Our Purpose</div>
            <div className="founder-card-desc">To make healthcare accessible to every individual in India.</div>
          </div>
        </div>
        <div className="founder-card">
          <div className="founder-card-ico" style={{ background: '#F5F3FF', color: '#7C3AED' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <div className="founder-card-title">Our Promise</div>
            <div className="founder-card-desc">One connected healthcare ecosystem for a healthier India.</div>
          </div>
        </div>
      </div>

    </section>
  )
}
