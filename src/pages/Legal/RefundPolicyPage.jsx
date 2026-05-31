import '../../styles/legal.css'

export default function RefundPolicyPage() {
  return (
    <>
      <section className="legal-hero">
        <div className="legal-hero-label">Legal</div>
        <h1>Cancellation &amp; <em>Refund Policy</em></h1>
        <p className="legal-hero-date">Effective Date: <strong>August 20, 2025</strong></p>
      </section>
      <section className="legal-content">
        <div className="legal-card">
          <p>This Cancellation &amp; Refund Policy explains how Arovita Healthcare Private Limited handles cancellations, rescheduling, and refunds for appointments and services booked through our Platform.</p>
          <h2>1. Appointment Cancellation &amp; Rescheduling</h2>
          <ul>
            <li><strong>User-initiated:</strong> You may cancel or reschedule your appointment through the app or by contacting support up to 2 hours before the scheduled time.</li>
            <li><strong>Late cancellations / No-shows:</strong> Cancelling within 2 hours or failing to attend &mdash; non-refundable.</li>
            <li><strong>Provider-initiated:</strong> If a doctor or partner cancels, you may opt for a free reschedule or a full refund.</li>
          </ul>
          <h2>2. Lab Tests &amp; Diagnostics</h2>
          <ul>
            <li>Free cancellation allowed up to 12 hours before sample collection.</li>
            <li>Cancellations within 12 hours may incur logistics charges.</li>
            <li>If the partner lab cancels, you receive a full refund or free re-booking.</li>
          </ul>
          <h2>3. Digital &amp; Telehealth Services</h2>
          <ul>
            <li>Completed teleconsultations are non-refundable unless a verified service failure occurs.</li>
            <li>If a technical issue on our side prevents delivery, you may choose a free re-attempt or a refund.</li>
          </ul>
          <h2>4. Refund Eligibility</h2>
          <ul>
            <li>Service cancelled by Arovita or our partner</li>
            <li>Duplicate payment detected</li>
            <li>Payment made but service not delivered and no reschedule accepted</li>
            <li>Verified service quality or fulfilment issue</li>
          </ul>
          <h2>5. Non-Refundable Cases</h2>
          <ul>
            <li>No-shows and late cancellations</li>
            <li>Convenience or platform fees</li>
            <li>Portions of services already utilised</li>
            <li>Third-party charges that are non-recoverable</li>
          </ul>
          <h2>6. Refund Method &amp; Timelines</h2>
          <p>Approved refunds are processed to the original payment method. It typically takes <strong>5-7 business days</strong> for the refund to reflect in your account. We will notify you once the refund is processed on our side.</p>
          <h2>7. How to Request a Refund</h2>
          <p>Initiate a cancellation or refund request through the app (Appointment details ? "Cancel" or "Request Refund") or contact our support team with your booking ID and reason.</p>
          <div className="legal-contact">
            <p><strong>Email:</strong> <a href="mailto:support@arovita.care">support@arovita.care</a></p>
            <p><strong>Website:</strong> <a href="https://arovita.care" target="_blank" rel="noopener noreferrer">arovita.care</a></p>
          </div>
          <h2>8. Contact Us</h2>
          <div className="legal-contact">
            <p><strong>Email:</strong> <a href="mailto:support@arovita.care">support@arovita.care</a></p>
            <p><strong>Address:</strong> Arovita Healthcare Private Limited, Second Floor, No.07/3, 15/1, 185/2, Nagananda Commercial Complex, Jayanagar, Bengaluru, Karnataka 560041</p>
          </div>
        </div>
      </section>
    </>
  )
}