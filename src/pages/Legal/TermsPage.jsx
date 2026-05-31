import '../../styles/legal.css'

export default function TermsPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="legal-hero-label">Legal</div>
        <h1>Terms &amp; <em>Conditions</em></h1>
        <p className="legal-hero-date">Effective Date: <strong>April 16, 2026</strong></p>
      </section>
      <section className="legal-content">
        <div className="legal-card">
          <h2>1. INTRODUCTION</h2>
          <p>These Terms and Conditions ("Terms") constitute a legally binding agreement between you ("User") and Arovita Healthcare Private Limited ("arovita.care", "we", "us", or "our"). These Terms govern your access to and use of the arovita.care mobile application, website, and related services (collectively, the "Platform").</p>
          <h2>2. USER ELIGIBILITY</h2>
          <h3>2.1 Age Requirement</h3>
          <p>The Platform is intended for use by individuals who are 18 years of age or older. By registering or using the Platform, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into a binding contract under the Indian Contract Act, 1872.</p>
          <h3>2.2 Minor Users</h3>
          <p><span className="legal-red">If you are below the age of 18, you may only use the Platform under the direct supervision and with the active consent of a parent or legal guardian.</span></p>
          <h2>3. NATURE OF PLATFORM</h2>
          <p><strong>Arovita.care</strong> provides technology infrastructure that enables users to discover, compare, and book healthcare services offered by independent third-party providers including doctors, diagnostic laboratories, and pharmacies. <strong>Arovita.care's</strong> role is limited to facilitating this connection.</p>
          <h2>4. USER RESPONSIBILITIES AND PROHIBITED CONDUCT</h2>
          <p>By using the Platform, you agree to provide accurate information, maintain confidentiality of your account, and use the Platform solely for lawful purposes. You must not engage in fraudulent bookings, provide false medical information, or attempt unauthorised access to the Platform.</p>
          <h2>5. PAYMENTS, REFUNDS, AND CANCELLATIONS</h2>
          <p>All payments are processed via secure, PCI-DSS compliant third-party payment gateways. Cancellation and refund policies vary by service type. Please refer to our separate Cancellation &amp; Refund Policy for details.</p>
          <table className="legal-table">
            <thead><tr><th>Service Type</th><th>Cancellation / Refund Rule</th></tr></thead>
            <tbody>
              <tr><td><strong>Doctor Consultation</strong></td><td>Cancellations more than 2 hours before appointment: full refund. Within 2 hours: non-refundable.</td></tr>
              <tr><td><strong>Lab Test (Home Collection)</strong></td><td>Full refund before sample collection begins. No refund after collection starts.</td></tr>
              <tr><td><strong>Lab Test (Walk-In)</strong></td><td>Full refund before patient arrives at lab. No refund after test initiated.</td></tr>
            </tbody>
          </table>
          <h2>6. INTELLECTUAL PROPERTY</h2>
          <p>The Platform and all its content is owned by Arovita Healthcare Private Limited and protected under applicable Indian intellectual property laws. No part may be reproduced without prior written consent.</p>
          <h2>7. NO MEDICAL LIABILITY</h2>
          <p>Information on the Platform is for general informational purposes only and should not be construed as medical advice. Always seek guidance from a qualified medical professional. In a medical emergency, immediately call 112.</p>
          <h2>8. LIMITATION OF LIABILITY</h2>
          <p><strong>Arovita.care's</strong> total aggregate liability shall not exceed the greater of: (a) the total amount paid by you for the specific service in the three months preceding the claim; or (b) INR 5,000.</p>
          <h2>9. DISPUTE RESOLUTION</h2>
          <p>Disputes shall first be addressed through internal escalation at support@arovita.care. Unresolved disputes may be referred to binding arbitration under the Arbitration and Conciliation Act, 1996, in Bengaluru, Karnataka, India.</p>
          <h2>10. CONTACT</h2>
          <div className="legal-contact">
            <p><strong>Email:</strong> <a href="mailto:support@arovita.care">support@arovita.care</a></p>
            <p><strong>Address:</strong> Arovita Healthcare Private Limited, Second Floor, No.07/3, 15/1, 185/2, 185/A, Nagananda Commercial Complex, Jayanagar, Bengaluru, Karnataka 560041</p>
          </div>
        </div>
      </section>
    </>
  )
}