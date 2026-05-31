const AROVITA = 'https://my.arovita.care'

export default function PatientServices() {
  return (
    <section className="services-section">
      <div className="services-grid">
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-appointment-booking.png" alt="" /></div>
          <div className="svc-title">Appointment booking</div>
          <div className="svc-desc">Find the right doctor and book in-clinic visits, anytime, anywhere.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-teleconsultation.png" alt="" /></div>
          <div className="svc-title">Teleconsultation</div>
          <div className="svc-desc">Speak to verified doctors over video, from the comfort of your home.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-lab-diagnostics.png" alt="" /></div>
          <div className="svc-title">Lab diagnostics</div>
          <div className="svc-desc">Home sample collection, results land straight in your record.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-pharmacy.png" alt="" /></div>
          <div className="svc-title">Pharmacy</div>
          <div className="svc-desc">Genuine medicines from licensed local chemists, delivered fast.</div>
          <div className="pharmacy-tag">Doorstep delivery</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-digital-records.png" alt="" /></div>
          <div className="svc-title">Digital health records</div>
          <div className="svc-desc">All your health reports and history — all in one secure timeline.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-emergency-sos.png" alt="" /></div>
          <div className="svc-title">Emergency / SOS</div>
          <div className="svc-desc">One tap to get urgent help and your nearest 24x7 care.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-continuous-care.png" alt="" /></div>
          <div className="svc-title">Continuous care</div>
          <div className="svc-desc">Refill reminders and follow-ups keep your care on track.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
        <a className="svc-card" href={AROVITA} target="_blank" rel="noopener noreferrer">
          <div className="svc-icon"><img src="/icons/icon-connected-ecosystem.png" alt="" /></div>
          <div className="svc-title">Connected ecosystem</div>
          <div className="svc-desc">Doctors, labs and pharmacies, working from the same records.</div>
          <div className="svc-arrow">&rarr;</div>
        </a>
      </div>
    </section>
  )
}
