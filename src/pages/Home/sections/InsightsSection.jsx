import { useState } from 'react'

const articles = {
  nutrition: {
    img: '/b11f0c20d461270e8a2aa12ee7d95369dcf4a871.jpg',
    tag: 'NUTRITION', date: 'May 18, 2024', read: '4 min read',
    title: 'What to Eat for Strong Immunity',
    body: (
      <>
        <p>Your immune system is your body's first line of defence — and what you eat plays a direct role in how well it functions.</p>
        <h4>Top Immunity-Boosting Foods</h4>
        <p><strong>Citrus fruits</strong> — oranges, lemons and grapefruits — are rich in Vitamin C, which stimulates the production of white blood cells. <strong>Leafy greens</strong> like spinach and kale pack antioxidants that fight inflammation. <strong>Berries</strong> contain flavonoids that reduce oxidative stress.</p>
        <p><strong>Ginger and turmeric</strong> are powerful anti-inflammatory spices used in Indian kitchens for centuries. Adding them to your diet even in small amounts — a cup of turmeric tea, or ginger in your dal — can have measurable benefits.</p>
        <h4>What to Avoid</h4>
        <p>Excess sugar suppresses the immune response for hours after consumption. Ultra-processed foods and alcohol deplete key nutrients like zinc and Vitamin D that your immune cells depend on.</p>
        <p>A balanced, colourful plate — rich in whole grains, legumes, fresh vegetables and fruit — is the single most effective dietary strategy for long-term immune resilience.</p>
      </>
    )
  },
  medical: {
    img: '/01b199b81c19e622e0bf4049af5b95e97eb2deff.jpg',
    tag: 'MEDICAL CARE', date: 'May 18, 2024', read: '6 min read',
    title: 'When Should You See a Doctor?',
    body: (
      <>
        <p>Knowing when to seek medical attention — versus waiting it out — can make a real difference in your health outcomes.</p>
        <h4>Go Immediately If You Have</h4>
        <p>Chest pain or tightness, sudden difficulty breathing, severe headache with no known cause, high fever above 103°F (39.4°C) that doesn't respond to medication, or any sign of a stroke — face drooping, arm weakness, speech difficulty.</p>
        <h4>See a Doctor Within 24–48 Hours For</h4>
        <p>Symptoms that worsen over 2–3 days, a fever lasting more than 3 days, persistent vomiting or diarrhoea, a rash that spreads, or worsening pain that disrupts sleep.</p>
        <h4>The Role of Regular Check-Ups</h4>
        <p>Prevention is better than cure. Annual check-ups — blood pressure, blood sugar, cholesterol, and general physical exams — can catch problems early, when they're most treatable. With Arovita, booking and tracking these visits takes under two minutes.</p>
      </>
    )
  },
  mental: {
    img: '/ffaa81812d0c4f2c1b5952847bbb30e0587540fc.jpg',
    tag: 'MENTAL HEALTH', date: 'May 14, 2024', read: '5 min read',
    title: 'Managing Stress in Busy Times',
    body: (
      <>
        <p>Chronic stress is one of the most underestimated health risks in modern life — linked to heart disease, weakened immunity, poor sleep and anxiety disorders.</p>
        <h4>Why Stress Builds Up</h4>
        <p>When your body perceives a threat — a deadline, a conflict, financial pressure — it releases cortisol and adrenaline. These are useful in short bursts, but when the stress is constant, these hormones stay elevated and begin to damage the body.</p>
        <h4>Practical Techniques That Work</h4>
        <p><strong>Box breathing</strong> — inhale 4 counts, hold 4, exhale 4, hold 4 — activates the parasympathetic nervous system within minutes. <strong>Daily movement</strong>, even a 20-minute walk, reduces cortisol significantly. <strong>Limiting screen time</strong> after 9 PM improves sleep quality, which in turn regulates stress hormones.</p>
        <p><strong>Mindfulness and meditation</strong>, as little as 10 minutes a day, have been clinically shown to reduce anxiety and improve focus. Apps and guided sessions can help you get started.</p>
        <h4>When to Seek Help</h4>
        <p>If stress is affecting your sleep, relationships, or ability to function at work for more than two weeks, speak to a mental health professional. Talking to someone is a sign of strength, not weakness.</p>
      </>
    )
  },
  heart: {
    img: '/0b78463f423935ef7f38aa491abf755639921e70.jpg',
    tag: 'HEART HEALTH', date: 'May 12, 2024', read: '4 min read',
    title: 'How to Keep Your Heart Healthy',
    body: (
      <>
        <p>Heart disease is the leading cause of death globally — yet up to 80% of cardiovascular events are preventable with the right lifestyle choices.</p>
        <h4>Know Your Numbers</h4>
        <p>Blood pressure, LDL cholesterol, blood sugar and BMI are the four key indicators of heart risk. Ideal blood pressure is below 120/80 mmHg. LDL cholesterol should stay under 100 mg/dL for most adults, and lower for those with existing risk factors.</p>
        <h4>Diet for a Healthy Heart</h4>
        <p>The Mediterranean diet — rich in olive oil, fish, legumes, nuts, fruits and vegetables — has the strongest evidence base for heart protection. Reduce sodium, saturated fats, and added sugars. Increase fibre from whole grains and lentils.</p>
        <h4>Move More, Sit Less</h4>
        <p>150 minutes of moderate aerobic activity per week — brisk walking, cycling, swimming — is the minimum recommended for heart health. Even breaking up long sitting periods with short walks every hour has measurable benefits on cardiovascular risk markers.</p>
        <p>Don't smoke. If you do, quitting is the single most impactful thing you can do for your heart — risk drops significantly within just one year of stopping.</p>
      </>
    )
  }
}

const cardData = [
  { key: 'nutrition', img: '/b11f0c20d461270e8a2aa12ee7d95369dcf4a871.jpg', imgStyle: { objectPosition: 'center bottom' }, tag: 'NUTRITION', title: 'What to Eat for Strong Immunity', date: 'May 18, 2024', read: '4 min read' },
  { key: 'medical', img: '/01b199b81c19e622e0bf4049af5b95e97eb2deff.jpg', imgStyle: {}, tag: 'MEDICAL CARE', title: 'When Should You See a Doctor?', date: 'May 18, 2024', read: '6 min read' },
  { key: 'mental', img: '/ffaa81812d0c4f2c1b5952847bbb30e0587540fc.jpg', imgStyle: { objectPosition: 'center 40%' }, tag: 'MENTAL HEALTH', title: 'Managing Stress in Busy Times', date: 'May 14, 2024', read: '5 min read' },
  { key: 'heart', img: '/0b78463f423935ef7f38aa491abf755639921e70.jpg', imgStyle: { objectPosition: 'center center' }, tag: 'HEART HEALTH', title: 'How to Keep Your Heart Healthy', date: 'May 12, 2024', read: '4 min read' },
]

export default function InsightsSection() {
  const [openArticle, setOpenArticle] = useState(null)

  function handleOpen(key) {
    setOpenArticle(key)
    document.body.style.overflow = 'hidden'
  }
  function handleClose() {
    setOpenArticle(null)
    document.body.style.overflow = ''
  }

  const article = openArticle ? articles[openArticle] : null

  return (
    <>
      {/* Article Modal */}
      {openArticle && article && (
        <div
          className="article-modal-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
          role="dialog"
          aria-modal="true"
        >
          <div className="article-modal-inner">
            <button className="article-modal-close" onClick={handleClose} aria-label="Close">&#x2715;</button>
            <img className="article-modal-img" src={article.img} alt={article.title} />
            <div className="article-modal-body">
              <span className="article-modal-tag">{article.tag}</span>
              <h2 className="article-modal-title">{article.title}</h2>
              <div className="article-modal-meta">
                <span>{article.date}</span>
                <span>{article.read}</span>
              </div>
              <div className="article-modal-content">{article.body}</div>
            </div>
          </div>
        </div>
      )}

      <section className="insights-section">
        <div className="insights-header">
          <div className="badge" style={{ border: '1px solid var(--border)', marginBottom: '24px' }}>
            <span className="badge-dot"></span>Health Articles &amp; Blogs
          </div>
          <h2>Health insights, simplified.</h2>
          <p>Expert-backed articles, wellness tips, and medical guidance to help you make informed healthcare decisions.</p>
        </div>

        <div className="insights-grid">
          {cardData.map((c) => (
            <div className="insight-card" key={c.key} onClick={() => handleOpen(c.key)} style={{ cursor: 'pointer' }}>
              <div className="insight-img">
                <img src={c.img} alt="" style={c.imgStyle} />
                <div className="insight-bookmark">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
              </div>
              <div className="insight-body">
                <span className="insight-tag">{c.tag}</span>
                <h3 className="insight-title">{c.title}</h3>
                <div className="insight-meta">
                  <span>{c.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    {c.read}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
