import '../../styles/legal.css'

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="legal-hero-label">Legal</div>
        <h1>Privacy <em>Policy</em></h1>
        <p className="legal-hero-date">Effective Date: <strong>April 16, 2026</strong></p>
      </section>
      <section className="legal-content">
        <div className="legal-card">
          <h2>1. INTRODUCTION</h2>
          <p>This Privacy Policy describes how Arovita Healthcare Private Limited ("arovita.care") collects, processes, uses, stores, and discloses personal data when you use our mobile application, website, and related healthcare services (collectively, the "Platform"). By using the Platform, you agree to the terms of this Privacy Policy.</p>
          <h2>2. INFORMATION WE COLLECT</h2>
          <h3>2.1 Personal Identity Information</h3>
          <p>Name, age, gender, date of birth, and address &mdash; used to create your health profile and uniquely identify you on the Platform.</p>
          <h3>2.2 Contact Information</h3>
          <p>Mobile number and email address &mdash; used for OTP authentication, appointment confirmations, reminders, and service alerts.</p>
          <h3>2.3 Health Information (Sensitive Personal Data)</h3>
          <p>Medical history, symptoms, prescriptions, diagnostic reports, and consultation records. This is processed only with your explicit consent and handled with strict confidentiality.</p>
          <h3>2.4 Technical and Device Information</h3>
          <p>Device identifier, IP address, operating system details, and usage logs &mdash; used for platform security, fraud detection, and performance improvement.</p>
          <h3>2.5 Payment Information</h3>
          <p>Transaction identifiers and payment status. We do not store full card numbers, CVV, or banking credentials.</p>
          <h2>3. APP PERMISSIONS</h2>
          <ul>
            <li><strong>Camera:</strong> Video consultations and capture of medical documents.</li>
            <li><strong>Microphone:</strong> Audio communication during live consultations.</li>
            <li><strong>Location:</strong> Suggesting nearby healthcare providers. Used only while the app is active.</li>
            <li><strong>Storage:</strong> Upload and sharing of medical records with providers.</li>
            <li><strong>Notifications:</strong> Service alerts, reminders, and updates.</li>
          </ul>
          <h2>4. HOW WE USE YOUR INFORMATION</h2>
          <p>We use your information to provide and improve our services, facilitate connections with healthcare providers, process payments and refunds, send service communications, and comply with applicable laws.</p>
          <h2>5. DATA SHARING</h2>
          <p>We share your data only with healthcare providers necessary to fulfil your requested service, and only after obtaining your consent. We do not sell your personal data. We may disclose data if required by law or court order.</p>
          <h2>6. DATA SECURITY</h2>
          <p>We implement industry-standard security measures including end-to-end encryption for data in transit (TLS 1.2+), AES-256 encryption at rest, role-based access controls, and regular security audits.</p>
          <h2>7. DATA RETENTION</h2>
          <p>We retain your data only as long as necessary for the stated purposes or as required by law. Medical records are retained for a minimum of three years from the last consultation. Upon account deletion, data is securely erased within 30 days subject to legal retention obligations.</p>
          <h2>8. YOUR RIGHTS</h2>
          <p>You have the right to access, correct, or request erasure of your personal data. You may withdraw consent at any time through Settings &gt; Privacy &amp; Consent. Submit requests to our Grievance Officer &mdash; acknowledged within 48 hours, resolved within 30 days.</p>
          <h2>9. GRIEVANCE OFFICER</h2>
          <table className="legal-table">
            <tbody>
              <tr><td><strong>Email</strong></td><td><a href="mailto:grievance@arovita.care">grievance@arovita.care</a></td></tr>
              <tr><td><strong>Response SLA</strong></td><td>Acknowledgement within 48 hours; resolution within 30 days.</td></tr>
              <tr><td><strong>Address</strong></td><td>Arovita Healthcare Private Limited, Second Floor, No.07/3, 15/1, 185/2, Nagananda Commercial Complex, Jayanagar, Bengaluru, Karnataka 560041</td></tr>
            </tbody>
          </table>
          <h2>10. CHANGES TO THIS POLICY</h2>
          <p>We may update this Privacy Policy periodically. Material changes will be notified at least 15 days before taking effect. Continued use after the effective date constitutes acceptance.</p>
          <h2>11. CONTACT US</h2>
          <div className="legal-contact">
            <p><strong>Email:</strong> <a href="mailto:support@arovita.care">support@arovita.care</a></p>
          </div>
        </div>
      </section>
    </>
  )
}