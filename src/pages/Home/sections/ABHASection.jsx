export default function ABHASection() {
  return (
    <section className="abha-banner">
      <div className="abha-left">
        <div className="abha-logo-box">
          <img
            src="/70c1f0ded5bdcd79b104872aa8de8fef143fea2b.png"
            alt="National Health Authority"
            style={{ width: '118px', height: '118px', objectFit: 'contain' }}
          />
        </div>
        <div className="abha-text">
          <h4>Create/Link your ABHA Health ID</h4>
          <p>Create Health IDs for you and your family members and build your health profile.</p>
        </div>
      </div>
      <a href="https://my.arovita.care" target="_blank" rel="noopener noreferrer" className="btn-fill" style={{ background: '#2563EB' }}>Create Now</a>
    </section>
  )
}
