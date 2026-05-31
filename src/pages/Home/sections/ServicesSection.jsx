export default function ServicesSection() {
  const features = [
    {
      icon: '/icons/icon-teleconsultation.png',
      title: 'Consult anywhere',
      desc: 'Connect with verified doctors instantly via video, voice, or chat. No waiting, just care when you need it.',
    },
    {
      icon: '/icons/icon-appointment-booking.png',
      title: 'Book Appointment & track',
      desc: 'Schedule appointments at your preferred time. Get reminders, directions and follow-up care in one flow.',
    },
    {
      icon: '/icons/icon-lab-diagnostics.png',
      title: 'Lab tests',
      desc: 'Order tests from certified labs, get home sample collection and results in your health record.',
    },
    {
      icon: '/icons/icon-pharmacy.png',
      title: 'Prescriptions',
      desc: 'Access and manage all your prescriptions digitally. Share with pharmacies and never lose a prescription again.',
    },
    {
      icon: '/icons/icon-digital-records.png',
      title: 'Your records',
      desc: 'All prescriptions, test results, diagnoses and medical history in a secure, shareable record. Secure integration.',
    },
    {
      icon: '/icons/icon-continuous-care.png',
      title: 'Care timeline',
      desc: 'A continuous story of your health — not separate visits. See patterns, trends and what works for you.',
    },
  ]

  return (
    <section className="complete-section">
      <div className="section-header">
        <h2>Your complete health, in one app.</h2>
        <p>Whether you're booking appointments, consulting doctors, ordering tests, buying medicines or keeping records — every part of your care is in one place, connected and continuous.</p>
      </div>
      <div className="features-grid">
        {features.map((f, i) => (
          <a className="feature-card" href="https://my.arovita.care" target="_blank" rel="noopener noreferrer" key={i}>
            <div className="feature-card-icon"><img src={f.icon} alt="" /></div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <div className="feature-arrow">&rarr;</div>
          </a>
        ))}
      </div>
    </section>
  )
}
