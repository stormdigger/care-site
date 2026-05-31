export default function SpecialtiesSection() {
  const specialties = [
    { icon: '/icons/icon-cardiology.png', label: 'Cardiology', color: 'spec-c1' },
    { icon: '/icons/icon-neurology.png', label: 'Neurology', color: 'spec-c2' },
    { icon: '/icons/icon-orthopedics.png', label: 'Orthopedics', color: 'spec-c3' },
    { icon: '/icons/icon-pediatrics.png', label: 'Pediatrics', color: 'spec-c4' },
    { icon: '/icons/icon-ophthalmology.png', label: 'Ophthalmology', color: 'spec-c5' },
    { icon: '/icons/icon-ent.png', label: 'ENT', color: 'spec-c1' },
    { icon: '/icons/icon-general-medicine.png', label: 'General\nMedicine', color: 'spec-c5' },
    { icon: '/icons/icon-gynaecology.png', label: 'Gynaecology', color: 'spec-c6' },
    { icon: '/icons/icon-pulmonology.png', label: 'Pulmonology', color: 'spec-c9' },
  ]

  return (
    <section className="spec-section">
      <div className="spec-container">
        <div className="spec-header">
          <div className="spec-header-left">
            <h2>All Specialties And Departments</h2>
            <p>From consultations and diagnostics to treatment and recovery, experience seamless care tailored to every patient need.</p>
          </div>
        </div>
        <div className="specs-grid">
          {specialties.map((s, i) => (
            <div className="spec-item" key={i}>
              <div className={`spec-icon-box ${s.color}`}>
                <img src={s.icon} alt="" />
              </div>
              <p>{s.label.replace('\n', ' ')}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
