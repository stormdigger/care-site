const roles = [
  { img: '/images/doc.jpg',  title: 'Doctor',       desc: 'Access patient history, write prescriptions, and consult patients seamlessly from one screen.' },
  { img: '/images/nur.jpg',  title: 'Nursing',      desc: 'Manage vitals, ward tasks, medication schedules and patient care in real time.' },
  { img: '/images/rec.jpg',  title: 'Receptionist', desc: 'Register patients, manage OPD queues and book appointments effortlessly.' },
  { img: '/images/phar.jpg', title: 'Pharmacy',     desc: 'Dispense medicines with zero errors, manage stock and connect directly to prescriptions.' },
  { img: '/images/lab.jpg',  title: 'Laboratory',   desc: 'Process lab orders, track samples and deliver digital reports straight to the patient chart.' },
]

export default function HmsDemoPlatform() {
  return (
    <section className="platform-section">
      <div className="platform-badge">
        <span className="platform-badge-dot"></span>Built for every department
      </div>
      <h2 className="platform-h2">One platform. Every workflow.</h2>
      <p className="platform-desc">Arovita HMS connects every department — from front desk to pharmacy — so every role has exactly what they need.</p>
      <div className="role-cards">
        {roles.map((r, i) => (
          <div className="role-card" key={i}>
            <div className="role-card-img">
              <img src={r.img} alt={r.title} />
            </div>
            <div className="role-card-body">
              <div className="role-card-title">{r.title}</div>
              <div className="role-card-desc">{r.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
