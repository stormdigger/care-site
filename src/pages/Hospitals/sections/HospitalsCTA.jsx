import { useDemoModal } from '../../../context/DemoModalContext'
import { Link } from 'react-router-dom'

export default function HospitalsCTA() {
  const { open } = useDemoModal()
  return (
    <div className="cta-wrap">
      <div className="cta-box">
        <div className="cta-left">
          <h2 className="cta-h2">Ready to transform your hospital operations?</h2>
          <p className="cta-desc">Book a personalized demo and see Arovita HMS in action.</p>
          <div className="cta-btns">
            <button className="btn-cta-or" onClick={open}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '16px', height: '16px' }}>
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Book a Free Demo
            </button>
          </div>
        </div>

        <div className="cta-mid">
          <img src="/images/hand-holding-tablet.png" alt="Hand holding tablet" />
        </div>

        <div className="cta-right">
          <div className="cta-trust-item">
            <div className="cta-trust-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/>
              </svg>
            </div>
            <div className="cta-trust-txt">Live demo of your use-cases</div>
          </div>
          <div className="cta-trust-item">
            <div className="cta-trust-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
            </div>
            <div className="cta-trust-txt">Q&amp;A with our HMS experts</div>
          </div>
          <div className="cta-trust-item">
            <div className="cta-trust-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '22px', height: '22px' }}>
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
              </svg>
            </div>
            <div className="cta-trust-txt">Tailored for your hospital workflow</div>
          </div>
        </div>
      </div>
    </div>
  )
}
