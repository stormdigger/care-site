export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-left">
        <h1 className="about-hero-h1">
          More than a company.
          <em>A commitment to care.</em>
        </h1>
        <p className="about-hero-desc">Arovita is India's connected healthcare ecosystem bringing patients, doctors, hospitals, pharmacies and diagnostics together on one intelligent platform.</p>
        <div className="about-hero-btns">
          <a href="#who" className="btn-primary-dark">
            Our Story
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>
      </div>
      <div className="about-hero-right">
        <div className="about-hero-mockup">
          <div className="about-hero-img">
            <img src="/images/image_b4123a8.png" alt="Arovita Doctors" />
          </div>
          <div className="ah-float ah-float-1">
            <div className="ah-float-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L3 7v5c0 5.3 3.84 9.8 9 11 5.16-1.2 9-5.7 9-11V7z"/><polyline points="9 12 11 14 15 10"/></svg></div>
            <div><div className="ah-float-title">Quality First</div><div className="ah-float-sub">Focused on better healthcare outcomes</div></div>
          </div>
          <div className="ah-float ah-float-2">
            <div className="ah-float-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3v6a4 4 0 0 0 8 0V3"/><circle cx="18" cy="11" r="2"/></svg></div>
            <div><div className="ah-float-title">Trusted Care</div><div className="ah-float-sub">From qualified healthcare experts</div></div>
          </div>
          <div className="ah-float ah-float-3">
            <div className="ah-float-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
            <div><div className="ah-float-title">All-in-One</div><div className="ah-float-sub">Healthcare Ecosystem</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}