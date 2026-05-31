const items = [
  {
    bg: '#E8F5EE', color: '#1C4A3B',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    title: 'Patient First', desc: 'Every decision we make puts patients first.'
  },
  {
    bg: '#EFF6FF', color: '#2563EB',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
    title: 'Safe & Secure', desc: 'Your health data and trust are always protected.'
  },
  {
    bg: '#F5F3FF', color: '#7C3AED',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>,
    title: 'Connected Ecosystem', desc: 'Bringing doctors, hospitals, labs & pharmacies together.'
  },
  {
    bg: '#FFF7ED', color: '#EA580C',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    title: 'Accessible for All', desc: 'Quality healthcare, anytime, anywhere.'
  },
  {
    bg: '#F0FDF4', color: '#16A34A',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L3 7v5c0 5.3 3.84 9.8 9 11 5.16-1.2 9-5.7 9-11V7z"/></svg>,
    title: 'Sustainable Future', desc: 'Building a healthier planet for generations to come.'
  },
  {
    bg: '#FFF1F2', color: '#E11D48',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>,
    title: 'Continuous Growth', desc: 'Learning and improving to serve you better.'
  },
]

export default function AboutCommitments() {
  return (
    <section className="commit-section">
      <div className="commit-header">
        <h2 className="commit-h2">Our Commitments</h2>
        <div className="commit-accent"></div>
      </div>
      <div className="commit-grid">
        {items.map((item, i) => (
          <div className="commit-item" key={i}>
            <div className="commit-ico" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
            <div>
              <div className="commit-title">{item.title}</div>
              <div className="commit-desc">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
