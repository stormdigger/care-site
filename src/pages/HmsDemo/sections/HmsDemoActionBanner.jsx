import { useDemoModal } from '../../../context/DemoModalContext'

export default function HmsDemoActionBanner() {
  const { open } = useDemoModal()
  return (
    <div className="action-banner-wrap" style={{ padding: '32px var(--pad)' }}>
      <div className="action-banner">
        <div className="action-banner-text">
          See Arovita HMS in action
          <span>Book a personalised demo for your hospital.</span>
        </div>
        <button className="action-banner-btn" onClick={open}>
          Request your Free demo now
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '13px', height: '13px' }}>
            <path d="M5 12h14M13 6l6 6-6 6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
