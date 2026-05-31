export default function HmsDemoGlance() {
  return (
    <section className="glance-section">
      <div className="glance-grid">
        <div>
          <h2 className="glance-h2">Hospital at a glance</h2>
          <p className="glance-desc">Real-time insights to help you make smarter decisions every day.</p>
          <div className="glance-features">
            {[
              'Live occupancy & bed status',
              'Revenue & billing overview',
              'Department performance',
              'Patient flow analytics',
            ].map((item, i) => (
              <div className="glance-feat" key={i}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {item}
              </div>
            ))}
          </div>
          <a href="#" className="glance-feat-link">Explore dashboard →</a>
        </div>
        <div className="glance-overview">
          <img src="/Background+Border (2).png" alt="HMS Dashboard" />
        </div>
        <div className="glance-right">
          <div className="glance-comp-card">
            <div className="glance-comp-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L3 7v5c0 5.3 3.84 9.8 9 11 5.16-1.2 9-5.7 9-11V7z"/>
                <polyline points="9 12 11 14 15 10"/>
              </svg>
            </div>
            <div>
              <div className="glance-comp-title">Integrated &amp; Connected</div>
              <div className="glance-comp-desc">All departments work together seamlessly in one system.</div>
            </div>
          </div>
          <div className="glance-comp-card">
            <div className="glance-comp-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="11" width="16" height="10" rx="2"/>
                <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
              </svg>
            </div>
            <div>
              <div className="glance-comp-title">Secure &amp; Compliant</div>
              <div className="glance-comp-desc">Your data is protected with enterprise-grade security and compliance.</div>
            </div>
          </div>
          <div className="glance-comp-card">
            <div className="glance-comp-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
            <div>
              <div className="glance-comp-title">Scalable &amp; Customizable</div>
              <div className="glance-comp-desc">Built to grow with your hospital, your way.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
