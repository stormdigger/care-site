import { Link } from 'react-router-dom'

const PLAYSTORE = 'https://play.google.com/store/apps/details?id=care.patientapp.arovita&pcampaignid=web_share'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* Brand */}
        <div className="footer-col">
          <Link to="/" className="footer-logo">
            <img src="/images/Arovita_new_logo.png" alt="Arovita" style={{ height: '250px', width: 'auto', filter: 'brightness(0) invert(1)' }} />
          </Link>
          <p className="footer-desc">India's connected healthcare ecosystem — bringing patients, doctors, hospitals and diagnostics together on one intelligent platform.</p>
          <div className="socials">
            <a href="https://www.linkedin.com/company/arovita-care" className="social" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
          </div>
        </div>

        {/* For Patients */}
        <div className="footer-col">
          <h5>FOR PATIENTS</h5>
          <ul>
            <li><a href={PLAYSTORE} target="_blank" rel="noopener noreferrer">Doctor Consultation</a></li>
            <li><a href={PLAYSTORE} target="_blank" rel="noopener noreferrer">Book Lab Tests</a></li>
            <li><a href={PLAYSTORE} target="_blank" rel="noopener noreferrer">Prescriptions</a></li>
            <li><a href={PLAYSTORE} target="_blank" rel="noopener noreferrer">Health Records</a></li>
            <li><a href={PLAYSTORE} target="_blank" rel="noopener noreferrer">Download the App</a></li>
          </ul>
        </div>

        {/* For Hospitals */}
        <div className="footer-col">
          <h5>FOR HOSPITALS</h5>
          <ul>
            <li><Link to="/hospitals">Hospital Solutions</Link></li>
            <li><Link to="/hms-demo">Arovita HMS</Link></li>
            <li><Link to="/hms-demo">Request a Demo</Link></li>
          </ul>
          <h5 style={{ marginTop: '32px' }}>COMPANY</h5>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><a href="mailto:support@arovita.care">Contact Us</a></li>
          </ul>
          <h5 style={{ marginTop: '32px' }}>LEGAL</h5>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
          </ul>
        </div>

        {/* Location */}
        <div className="footer-col">
          <h5>LOCATION</h5>
          <p className="footer-desc" style={{ fontSize: '15px', lineHeight: '2' }}>
            Arovita Healthcare Private Limited,
            2nd Floor, No.07/3, 15/1, 185/2, 185/A,
            Business Synergy Center, Nagananda Complex,
            18th Main Rd, Jayanagar,
            Bengaluru — 560041
          </p>
        </div>

      </div>
      <div className="footer-bottom">
        <div>&copy; 2026 Arovita Healthcare Pvt. Ltd. All rights reserved.</div>
        <div className="footer-contact">
          <span>support@arovita.care</span>
          <span>Bengaluru, India</span>
        </div>
      </div>
    </footer>
  )
}
