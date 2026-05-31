import { Link } from 'react-router-dom'

export default function CTACardsSection() {
  return (
    <>
      <div className="cta-section-header">
        <h2>Care, made simple.</h2>
        <p>Everything you need to take control of your health — book a test or consult a doctor, all in one place.</p>
      </div>
      <section className="cta-section">
        {/* Lab Tests Card */}
        <div className="cta-card">
          <div className="cta-badge" style={{ color: '#059669', background: '#D1FAE5' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 3h6v4l3 8a3 3 0 0 1-2.8 4H8.8A3 3 0 0 1 6 15l3-8V3z"></path>
            </svg>
            Lab Tests
          </div>
          <div className="cta-icon-box" style={{ background: '#D1FAE5', color: '#10B981' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 3h6v4l3 8a3 3 0 0 1-2.8 4H8.8A3 3 0 0 1 6 15l3-8V3z"></path>
            </svg>
          </div>
          <h3>Book Lab Tests at Home</h3>
          <p>Order lab tests, get home sample collection and results delivered directly into your health record.</p>
          <div className="cta-features">
            <span className="cta-feature">Home pickup</span>
            <span className="cta-feature">Fast results</span>
            <span className="cta-feature">Digital reports</span>
          </div>
          <div className="cta-card-bottom">
            <a href="https://my.arovita.care" target="_blank" rel="noopener noreferrer" className="cta-btn" style={{ background: 'var(--green)' }}>Book Now &rarr;</a>
            <span className="cta-time">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              Results in 24 hrs
            </span>
          </div>
        </div>

        {/* Teleconsultation Card */}
        <div className="cta-card cta-orange">
          <div className="cta-badge" style={{ color: '#E8692A', background: '#FFEDD5' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Teleconsultation
          </div>
          <div className="cta-icon-box" style={{ background: '#FFEDD5', color: '#E8692A' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.47 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
          </div>
          <h3>Consult a Doctor Instantly</h3>
          <p>Connect with verified doctors via video or audio call — from the comfort of your home, anytime you need care.</p>
          <div className="cta-features">
            <span className="cta-feature">Video &amp; audio</span>
            <span className="cta-feature">Verified doctors</span>
            <span className="cta-feature">Available 24/7</span>
          </div>
          <div className="cta-card-bottom">
            <a href="https://my.arovita.care" target="_blank" rel="noopener noreferrer" className="cta-btn" style={{ background: 'var(--green)' }}>Consult Now &rarr;</a>
            <span className="cta-time">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              No waiting time
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
