import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from '../Button/Button'
import './Navbar.css'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/projects', label: 'Projects', end: false },
  { to: '/experience', label: 'Experience', end: false },
  { to: '/contact', label: 'Contact', end: false },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [openPath, setOpenPath] = useState(null)
  const progressRef = useRef(null)
  const { pathname } = useLocation()

  const isMobileMenuOpen = openPath === pathname

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsScrolled(currentY >= 30)

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, currentY / scrollableHeight))
          : 0

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenPath(null)
    }
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpenPath(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const toggleMobileMenu = () => {
    setOpenPath((prev) => (prev === pathname ? null : pathname))
  }

  const closeMobileMenu = () => setOpenPath(null)

  return (
    <>
      {/* Top Scroll Progress Line */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="navbar__progress"
      />

      <div className={`navbar-wrapper${isScrolled ? ' navbar-wrapper--scrolled' : ''}`}>
        <header
          role="banner"
          className={`navbar${isScrolled ? ' navbar--scrolled' : ''}`}
        >
          <nav aria-label="Primary navigation" className="navbar__inner">
            {/* Left: Glass Monogram + Brand Name */}
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="navbar__brand"
              aria-label="Khusbu Sah — Home"
            >
              <span className="navbar__monogram">&lt;KS /&gt;</span>
              <span className="navbar__brand-name">Khusbu Sah</span>
            </Link>

            {/* Center: Navigation Pill Track */}
            <ul className="navbar__links" role="list">
              {NAV_LINKS.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `navbar__link${isActive ? ' navbar__link--active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span aria-hidden="true" className="navbar__active-dot" />
                        )}
                        <span>{label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Right: Reusable Resume Button & Mobile Toggle */}
            <div className="navbar__actions">
              <Button
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon="↗"
                className="navbar__resume-cta"
                aria-label="Open Resume PDF"
              >
                Resume
              </Button>

              <button
                type="button"
                onClick={toggleMobileMenu}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navbar-menu"
                className={`navbar__toggle${isMobileMenuOpen ? ' navbar__toggle--open' : ''}`}
              >
                <span className="navbar__toggle-line" />
                <span className="navbar__toggle-line" />
                <span className="navbar__toggle-line" />
              </button>
            </div>
          </nav>
        </header>

        {/* Mobile Floating Frosted-Glass Dropdown */}
        <div
          id="mobile-navbar-menu"
          aria-hidden={!isMobileMenuOpen}
          className={`navbar__mobile${isMobileMenuOpen ? ' navbar__mobile--open' : ''}`}
        >
          <div className="navbar__mobile-card">
            <ul className="navbar__mobile-links" role="list">
              {NAV_LINKS.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={closeMobileMenu}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    className={({ isActive }) =>
                      `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{label}</span>
                        {isActive && (
                          <span aria-hidden="true" className="navbar__active-dot" />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="navbar__mobile-footer">
              <Button
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                variant="secondary"
                icon="↗"
                className="navbar__resume-cta--mobile"
              >
                Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
