export default function AboutWhoWeAre() {
  return (
    <section className="who-section" id="who">
      <div className="who-left">
        <h2 className="who-h2">Who We Are</h2>
        <p className="who-desc">Founded on the belief that healthcare should be simple, transparent, and connected, Arovita brings every aspect of care under one roof.</p>
        <ul className="who-list">
          <li><span className="who-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>From finding the right doctor to booking appointments.</li>
          <li><span className="who-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>From lab tests to medicines, all in one app.</li>
          <li><span className="who-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>From emergencies to continuous care, we're with you.</li>
        </ul>
      </div>
      <div className="who-right">
        <div className="who-img-main">
          <img src="/images/ab0.png" alt="Arovita team" />
          <div className="who-purpose">
            <div className="who-purpose-logo"><svg viewBox="0 0 20 22" fill="none"><path d="M10 1C10 1 3 5.5 3 12C3 16.5 6 20 10 21.5C14 20 17 16.5 17 12C17 5.5 10 1 10 1Z" fill="white"/></svg></div>
            <div><div className="who-purpose-text">Arovita</div><div className="who-purpose-sub">Our Purpose</div></div>
          </div>
        </div>
        <div className="who-img-sm">
          <img src="/images/ab2.png" alt="Arovita doctors" />
        </div>
        <div className="who-img-sm who-promise-wrap">
          <img src="/images/ab3.png" alt="Arovita app" />
          <div className="who-promise">
            <div className="who-promise-text">Our Promise</div>
            <div className="who-promise-sub">Connected healthcare for a healthier India</div>
          </div>
        </div>
      </div>
    </section>
  )
}