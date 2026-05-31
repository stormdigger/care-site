export default function HospitalsWhyStrip() {
  const items = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2"/>
          <path d="M8 21h8M12 17v4"/>
          <path d="M7 7h2l2 6 2-4 1 2h3"/>
        </svg>
      ),
      title: 'Workflow Driven', desc: 'Designed with real hospital workflows, not just features.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L3 7v5c0 5.3 3.84 9.8 9 11 5.16-1.2 9-5.7 9-11V7z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      ),
      title: 'Secure & Compliant', desc: 'Your data is encrypted and always protected.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"/>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
          <path d="M15 5l3 3"/>
        </svg>
      ),
      title: 'Easy to Adopt', desc: 'Simple UI, quick training and amazing support.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <path d="M9 22V12h6v10"/>
          <path d="M21 9l-9-7"/>
        </svg>
      ),
      title: 'Scalable', desc: 'From 1 clinic to 100+ locations with ease.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>
        </svg>
      ),
      title: 'Always Evolving', desc: 'Continuous updates based on customer feedback.'
    },
  ]

  return (
    <section className="why-strip">
      <div className="why-badge-top"><span className="badge-dot"></span>WHY HOSPITALS CHOOSE AROVITA</div>
      <div className="why-grid">
        {items.map((item, i) => (
          <div className="why-item" key={i}>
            <div className="why-ico">{item.icon}</div>
            <div className="why-title">{item.title}</div>
            <div className="why-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
