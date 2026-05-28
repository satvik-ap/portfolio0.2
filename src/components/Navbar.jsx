import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    // Run once on load to set correct state
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault()
    setMenuOpen(false) // Close mobile menu dropdown on click
    const target = document.getElementById(targetId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''} ${menuOpen ? 'navbar-menu-open' : ''}`}>
      <div className="navbar-container">
        <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'center')} className="navbar-logo">
          Satvik AP
        </a>

        {/* Desktop Links (hidden on mobile below 768px) */}
        <div className="navbar-links desktop-only">
          <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')} className="navbar-link">
            <span className="navbar-nav-bullet">//</span> About
          </a>
          <a href="#skills" onClick={(e) => handleSmoothScroll(e, 'skills')} className="navbar-link">
            <span className="navbar-nav-bullet">//</span> Skills
          </a>
          <a href="#projects" onClick={(e) => handleSmoothScroll(e, 'projects')} className="navbar-link">
            <span className="navbar-nav-bullet">//</span> Projects
          </a>
          <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} className="navbar-link">
            <span className="navbar-nav-bullet">//</span> Contact
          </a>
        </div>

        {/* Hamburger Icon (visible on mobile below 768px) */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          className={`navbar-hamburger ${menuOpen ? 'hamburger-active' : ''}`}
          aria-label="Toggle navigation menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu (pure CSS transition and height/opacity animations) */}
      <div className={`navbar-mobile-menu ${menuOpen ? 'mobile-menu-active' : ''}`}>
        <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')} className="navbar-mobile-link">
          <span className="navbar-nav-bullet">//</span> About
        </a>
        <a href="#skills" onClick={(e) => handleSmoothScroll(e, 'skills')} className="navbar-mobile-link">
          <span className="navbar-nav-bullet">//</span> Skills
        </a>
        <a href="#projects" onClick={(e) => handleSmoothScroll(e, 'projects')} className="navbar-mobile-link">
          <span className="navbar-nav-bullet">//</span> Projects
        </a>
        <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')} className="navbar-mobile-link">
          <span className="navbar-nav-bullet">//</span> Contact
        </a>
      </div>
    </nav>
  )
}
