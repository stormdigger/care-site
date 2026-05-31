import { useState, useEffect } from 'react'

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyIN0jRdO3d8-H7JIJvJMsUtBARSmhHeOlt26JFS_yGLzivs2c7fKg3HrjyGFD6LAM_PA/exec'

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91' },
  { code: '+1',  label: '🇺🇸 +1'  },
  { code: '+44', label: '🇬🇧 +44' },
  { code: '+61', label: '🇦🇺 +61' },
  { code: '+971',label: '🇦🇪 +971'},
  { code: '+65', label: '🇸🇬 +65' },
  { code: '+60', label: '🇲🇾 +60' },
  { code: '+880',label: '🇧🇩 +880'},
  { code: '+92', label: '🇵🇰 +92' },
  { code: '+94', label: '🇱🇰 +94' },
]

export default function DemoModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', hospital: '', location: '', email: '', phone: '', notes: '' })
  const [countryCode, setCountryCode] = useState('+91')
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setStatus('idle')
      setForm({ name: '', hospital: '', location: '', email: '', phone: '', notes: '' })
      setCountryCode('+91')
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  if (!isOpen) return null

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    // Combine country code + number, strip non-digits from number
    const cleanPhone = form.phone.replace(/\D/g, '')
    const fullPhone = countryCode + cleanPhone
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, phone: fullPhone })
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="demo-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="demo-modal">
        <button className="demo-close" onClick={onClose} aria-label="Close">✕</button>

        {status === 'success' ? (
          <div className="demo-success">
            <div className="demo-success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h3>Request Received!</h3>
            <p>Thank you! We'll get back to you within 24 hours to schedule your personalized demo.</p>
            <button className="demo-submit" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="demo-header">
              <div className="demo-badge">DEMO</div>
              <h2>Request a demo</h2>
              <p>Fill in your details and our team will reach out within 24 hours.</p>
            </div>

            <form className="demo-form" onSubmit={handleSubmit}>
              <div className="demo-row">
                <div className="demo-field">
                  <label>Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Dr. Ravi Kumar" required />
                </div>
                <div className="demo-field">
                  <label>Hospital / Clinic Name *</label>
                  <input name="hospital" value={form.hospital} onChange={handleChange} placeholder="Apollo Hospital" required />
                </div>
              </div>
              <div className="demo-row">
                <div className="demo-field">
                  <label>Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="ravi@example.com" required />
                </div>
                <div className="demo-field">
                  <label>Phone Number *</label>
                  <div className="demo-phone-row">
                    <select
                      className="demo-country-select"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      {COUNTRY_CODES.map(c => (
                        <option key={c.code} value={c.code}>{c.label}</option>
                      ))}
                    </select>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="98765 43210"
                      required
                      className="demo-phone-input"
                    />
                  </div>
                </div>
              </div>
              <div className="demo-field">
                <label>Location</label>
                <input name="location" value={form.location} onChange={handleChange} placeholder="Hyderabad, Telangana" />
              </div>
              <div className="demo-field">
                <label>What would you like to see in the demo?</label>
                <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="e.g. OPD workflow, billing module, teleconsultation..." rows="3" />
              </div>

              {status === 'error' && (
                <div className="demo-error">Something went wrong. Please try again.</div>
              )}

              <button className="demo-submit" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending...' : 'Request Demo →'}
              </button>

              <p className="demo-note">No credit card required. Our team will contact you to schedule a time.</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
