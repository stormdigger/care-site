export default function PatientTrustBar() {
  const items = [
    { title: 'Secure integration', sub: 'Your data, always safe' },
    { title: 'Verified doctors & chemists', sub: 'Trusted network you can rely on' },
    { title: 'Same-day, near you', sub: 'Faster care, closer to home' },
    { title: 'Enterprise-grade security', sub: 'Your data is always protected' },
  ]

  return (
    <section className="trust-bar">
      {items.map((item, i) => (
        <div className="tbar-item" key={i}>
          <div className="tbar-ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <polyline points="9 12 11 14 15 10"/>
            </svg>
          </div>
          <div>
            <div className="tbar-txt">{item.title}</div>
            <div className="tbar-sub">{item.sub}</div>
          </div>
        </div>
      ))}
    </section>
  )
}
