import { useDemoModal } from '../../../context/DemoModalContext'

export default function HmsDemoHero() {
  const { open } = useDemoModal()
  return (
    <section className="hd-hero">
      <div className="hd-hero-left">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-dot"></span>Arovita HMS Demo
        </div>
        <h1 className="hd-h1">A complete HMS,<br />designed for every role<br />in your hospital.</h1>
        <p className="hd-hero-desc">Explore how Arovita HMS brings all departments, workflows, and people together — in one connected and intelligent platform.</p>
        <div className="hero-ctas">
          <button className="hero-cta-primary" onClick={open}>Book Free Demo</button>
        </div>
      </div>
      <div className="hd-hero-img-wrap">
        <img src="/images/hms-laptop-dashboard.jpg" alt="Arovita HMS dashboard" />
      </div>
    </section>
  )
}
