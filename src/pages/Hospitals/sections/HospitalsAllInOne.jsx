export default function HospitalsAllInOne() {
  return (
    <section className="all-section">
      <div>
        <h2 className="all-h2">Everything you need.<br />All in one place.</h2>
        <p className="all-desc">Arovita HMS brings all hospital operations together in a single, intelligent platform that's easy to use and built to grow with your organisation.</p>
        <ul className="all-list">
          {[
            'Unified patient record',
            'Real-time dashboards',
            'Role-based workflows',
            'Mobile & web access',
            '24×7 expert support',
          ].map((item, i) => (
            <li key={i}>
              <div className="all-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="all-visual">
        <img src="/Group 1000002888.png" alt="Arovita HMS Dashboard" className="all-img-1" />
      </div>
    </section>
  )
}
