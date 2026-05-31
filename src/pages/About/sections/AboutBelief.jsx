export default function AboutBelief() {
  return (
    <div className="belief-wrap">
      <div className="belief-section">
        <div className="belief-img">
          <img src="/images/about-doctor-family.png" alt="Doctor with family" />
        </div>
        <div className="belief-content">
          <div className="belief-eyebrow">Our Belief</div>
          <h2 className="belief-h2">Better care today.<br /><em>Healthier lives tomorrow.</em></h2>
          <p className="belief-desc">We believe healthcare is more than treatment — it's about building relationships, empowering communities, and creating a future where everyone can live healthier, fuller lives.</p>
          <a href="/patients" className="belief-btn">
            Explore Our Impact
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>
        </div>
      </div>
    </div>
  )
}