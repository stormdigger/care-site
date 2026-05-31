import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDemoModal } from '../context/DemoModalContext'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { open } = useDemoModal()
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Close mobile menu on outside click
  useEffect(() => {
    function handleClick(e) {
      if (!menuOpen) return
      const menu = document.getElementById('mobMenu')
      const btn = document.querySelector('.hamburger')
      if (menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [menuOpen])

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  return (
    <>
      <nav className="nav" id="site-nav">
        <Link to="/" className="nav-logo">
          <img src="/images/Arovita_new_logo.png" alt="Arovita" className="nav-logo-img" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
          <li><Link to="/patients" className={isActive('/patients') ? 'active' : ''}>For Patients</Link></li>
          <li><Link to="/hospitals" className={isActive('/hospitals') ? 'active' : ''}>For Hospitals</Link></li>
          <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About Us</Link></li>
        </ul>
        <div className="nav-right">
          <Link to="/hms-demo" className="btn-ghost">Request HMS Free Demo</Link>
          <a href="https://my.arovita.care" className="btn-fill" target="_blank" rel="noopener noreferrer">Login / Sign up</a>
        </div>
        <button
          className="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className={`mob-menu${menuOpen ? ' open' : ''}`} id="mobMenu">
        <Link to="/">Home</Link>
        <Link to="/patients">For Patients</Link>
        <Link to="/hospitals">For Hospitals</Link>
        <Link to="/about">About Us</Link>
        <div className="mob-menu-btns">
          <Link to="/hms-demo" className="btn-ghost" style={{ textAlign: 'center' }} onClick={() => setMenuOpen(false)}>Request HMS Free Demo</Link>
          <a href="https://my.arovita.care" className="btn-fill" target="_blank" rel="noopener noreferrer">Login / Sign up</a>
        </div>
      </div>
    </>
  )
}
