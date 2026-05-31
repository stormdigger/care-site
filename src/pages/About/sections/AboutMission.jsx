export default function AboutMission() {
  return (
    <section className="mission-section" id="mission">
      <div className="mission-header">
        <div className="mission-eyebrow"><span className="mission-eyebrow-dot"></span>Our Purpose</div>
        <h2 className="mission-h2">Guided by purpose.<br /><em>Committed to care.</em></h2>
        <p className="mission-desc">Our mission drives what we do today. Our vision shapes the healthier tomorrow we're building together.</p>
      </div>
      <div className="mission-grid">
        <div className="mission-card">
          <div className="mission-card-ico">
            <img src="/SVG.png" alt="Mission" />
          </div>
          <div className="mission-card-title">Our Mission</div>
          <div className="mission-card-accent"></div>
          <p className="mission-card-desc">To make quality healthcare accessible, affordable, and seamless for everyone through innovation, compassion, and trust &mdash; empowering healthier lives every day.</p>
        </div>
        <div className="mission-card">
          <div className="mission-card-ico">
            <img src="/SVG-vision.png" alt="Vision" />
          </div>
          <div className="mission-card-title">Our Vision</div>
          <div className="mission-card-accent"></div>
          <p className="mission-card-desc">To make healthcare feel like one continuous journey &mdash; where every patient's health story is connected. Arovita is the platform that connects every step of it.</p>
        </div>
      </div>
    </section>
  )
}
