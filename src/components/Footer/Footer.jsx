import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../Button/Button'
import './Footer.css'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    tooltip: 'thekhusbu-sah-dev',
    href: 'https://github.com/thekhusbu-sah-dev',
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    tooltip: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/khusbu-sah-web-developer-713a98399',
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    tooltip: 'sahkhusbu393@gmail.com',
    href: 'mailto:sahkhusbu393@gmail.com',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
]

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="section-container footer__inner">
        <div className="footer__grid">
          {/* ───── Left Column: Brand, Tagline & Availability ───── */}
          <div className="footer__brand-col">
            <Link
              to="/"
              onClick={handleBackToTop}
              className="footer__brand"
              aria-label="Khusbu Sah — Back to Home"
            >
              <span className="footer__brand-bracket" aria-hidden="true">
                &lt;
              </span>
              <span className="footer__brand-name">KhusbuSah</span>
              <span className="footer__brand-bracket" aria-hidden="true">
                {' />'}
              </span>
            </Link>

            <p className="footer__tagline">
              Full-Stack Web Developer building clean, responsive, and scalable
              web applications.
            </p>

            <div className="footer__availability">
              <span className="footer__status-dot" aria-hidden="true">
                <span className="footer__status-ping" />
                <span className="footer__status-core" />
              </span>
              <span>Open to Full-Time Roles &amp; Opportunities</span>
            </div>
          </div>

          {/* ───── Middle Column: Quick Navigation ───── */}
          <div className="footer__nav-col">
            <h3 className="footer__col-title">Quick Links</h3>
            <nav className="footer__nav" aria-label="Footer navigation">
              {QUICK_LINKS.map(({ label, to }) => (
                <Link
                  key={to}
                  to={to}
                  className="footer__nav-link"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* ───── Right Column: Connect & Resume CTA ───── */}
          <div className="footer__connect-col">
            <h3 className="footer__col-title">Connect</h3>

            <div className="footer__socials" aria-label="Social links">
              {SOCIAL_LINKS.map(({ label, tooltip, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={`${label}: ${tooltip}`}
                  className="footer__social-link"
                >
                  {icon}
                  <span className="footer__social-tooltip" aria-hidden="true">
                    {tooltip}
                  </span>
                </a>
              ))}
            </div>

            <div className="footer__resume-wrap">
              <Button
                href="/resume.pdf"
                download="Khusbu_Sah_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                magnetic
              >
                Download Resume
              </Button>
            </div>
          </div>
        </div>

        {/* ───── Bottom Bar: Copyright & Back to Top ───── */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; 2026 Khusbu Sah. Built with React &amp; Vite.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="footer__back-top"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <span className="footer__back-arrow" aria-hidden="true">
              &uarr;
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
