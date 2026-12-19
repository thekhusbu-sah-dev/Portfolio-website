import React, { useState, useEffect } from 'react'
import Button from '../../components/Button/Button'
import portraitImg from '../../assets/khusbu-portrait.jpg'
import { HERO_ROLES } from '../../data/skills'
import './Hero.css'

function GitHubIcon() {
  return (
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
  )
}

function LinkedInIcon() {
  return (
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
  )
}

function ReactIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className="hero-icon__react-svg"
    >
      <circle cx="12" cy="12" r="2.1" className="hero-icon__react-core" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" className="hero-icon__react-ring" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(60 12 12)"
        className="hero-icon__react-ring"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(120 12 12)"
        className="hero-icon__react-ring"
      />
    </svg>
  )
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden="true">
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        strokeLinejoin="round"
        className="hero-icon__node-outer"
      />
      <path
        d="M12 7.2L16.2 9.6V14.4L12 16.8L7.8 14.4V9.6L12 7.2Z"
        className="hero-icon__node-inner"
      />
    </svg>
  )
}

function MongoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C12 2.5 7 7.8 7 13.1C7 16.7 9.4 19.3 11.4 20.3V22H12.6V20.3C14.6 19.3 17 16.7 17 13.1C17 7.8 12 2.5 12 2.5Z"
        className="hero-icon__mongo-leaf"
      />
      <path
        d="M12 4.4V19.6"
        strokeLinecap="round"
        className="hero-icon__mongo-vein"
      />
    </svg>
  )
}

const TECH_BADGES = [
  {
    name: 'React',
    Icon: ReactIcon,
    posClass: 'hero__tech-pos--tr',
    tooltipClass: 'hero__tooltip--top',
    delayClass: 'hero__badge-float--1',
  },
  {
    name: 'Node.js',
    Icon: NodeIcon,
    posClass: 'hero__tech-pos--bl',
    tooltipClass: 'hero__tooltip--bottom',
    delayClass: 'hero__badge-float--2',
  },
  {
    name: 'MongoDB',
    Icon: MongoIcon,
    posClass: 'hero__tech-pos--br',
    tooltipClass: 'hero__tooltip--bottom',
    delayClass: 'hero__badge-float--3',
  },
]

export default function Hero() {
  const [revealed, setRevealed] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(HERO_ROLES[0].length)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setRevealed(true))
    return () => cancelAnimationFrame(frameId)
  }, [])

  useEffect(() => {
    const targetRole = HERO_ROLES[roleIndex]
    let timerId

    if (!isDeleting && charCount < targetRole.length) {
      timerId = setTimeout(() => setCharCount((prev) => prev + 1), 65)
    } else if (!isDeleting && charCount === targetRole.length) {
      timerId = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && charCount > 0) {
      timerId = setTimeout(() => setCharCount((prev) => prev - 1), 35)
    } else if (isDeleting && charCount === 0) {
      timerId = setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)
      }, 250)
    }

    return () => clearTimeout(timerId)
  }, [roleIndex, charCount, isDeleting])

  const currentText = HERO_ROLES[roleIndex].slice(0, charCount)
  const revealClass = (delayClass) =>
    `hero__reveal ${delayClass}${revealed ? ' hero__reveal--visible' : ''}`

  return (
    <section id="hero" aria-label="Hero Introduction" className="hero">
      <div aria-hidden="true" className="hero__dot-grid" />

      <div className="section-container hero__container">
        <div className="hero__grid">
          {/* ───── Left Column: Typography, Role Typing & Magnetic CTAs ───── */}
          <div className="hero__left">
            <div className={`hero__pill-wrap ${revealClass('hero__delay-0')}`}>
              <span aria-hidden="true" className="hero__pill-beam-center">
                <span className="hero__pill-beam" />
              </span>

              <span className="hero__pill-inner">
                <span className="hero__status-dot" aria-hidden="true">
                  <span className="hero__status-ping" />
                  <span className="hero__status-core" />
                </span>
                <span>KHUSBU SAH — FULL-STACK DEVELOPER</span>
              </span>
            </div>

            <h1 className="hero__headline">
              <span className="hero__mask">
                <span
                  className={`hero__headline-line hero__headline-line--white hero__mask-inner hero__delay-1${
                    revealed ? ' hero__mask-inner--visible' : ''
                  }`}
                >
                  Crafting Digital
                </span>
              </span>

              <span className="hero__mask">
                <span
                  className={`hero__headline-line hero__headline-line--gradient hero__mask-inner hero__delay-2${
                    revealed ? ' hero__mask-inner--visible' : ''
                  }`}
                >
                  Experiences That Scale.
                </span>
              </span>
            </h1>

            <p
              className={`hero__typing ${revealClass('hero__delay-3')}`}
              aria-live="polite"
            >
              Specializing in{' '}
              <span className="hero__typing-role">{currentText}</span>
              <span className="hero__typing-cursor" aria-hidden="true">
                |
              </span>
            </p>

            <p className={`hero__description ${revealClass('hero__delay-4')}`}>
              2+ years of production experience building full-stack MERN
              applications, responsive multi-page business websites, and clean
              backend architectures deployed on Vercel and cPanel.
            </p>

            <div className={`hero__actions ${revealClass('hero__delay-5')}`}>
              <Button to="/projects" variant="primary" magnetic>
                View Projects
              </Button>

              <Button to="/contact" variant="secondary" magnetic>
                Contact Me
              </Button>

              <a
                href="https://github.com/thekhusbu-sah-dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hero__social-btn"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/khusbu-sah-web-developer-713a98399"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="hero__social-btn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          {/* ───── Right Column: 3 Orbit Rings + Glowing Hexagon Portrait ───── */}
          <div className="hero__right">
            <div className="hero__showcase">
              <div aria-hidden="true" className="hero__halo" />

              {/* Ring 1: Outer Dashed Orbit Ring */}
              <div aria-hidden="true" className="hero__orbit-outer">
                <span className="hero__dot-outer-top" />
                <span className="hero__dot-outer-bottom" />
              </div>

              {/* Ring 2: Middle Orbit Track */}
              <div aria-hidden="true" className="hero__orbit-middle">
                <span className="hero__dot-middle-right" />
              </div>

              {/* Ring 3: Inner Rotating Glowing Cyan-White Orbital Arc */}
              <div aria-hidden="true" className="hero__orbit-inner">
                <div className="hero__orbit-trail-blur" />
                <div className="hero__orbit-trail" />
                <span className="hero__dot-sparkle" />
              </div>

              {/* Central Sky-Cyan Hexagon Portrait Frame */}
              <div className="hero__hex-frame">
                <div className="hero__hex-glow">
                  <div className="hero__hex-outer">
                    <div className="hero__hex-inner">
                      <img
                        src={portraitImg}
                        alt="Khusbu Sah — Full-Stack Web Developer"
                        className="hero__portrait-img"
                      />
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 100 114"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="hero__hex-svg"
                  >
                    <polygon
                      points="50,1.5 98.5,29 98.5,85 50,112.5 1.5,85 1.5,29"
                      fill="none"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                      className="hero__hex-svg-stroke"
                    />
                  </svg>
                </div>
              </div>

              {/* 4 Floating Tech Icon Badges */}
              {TECH_BADGES.map(({ name, Icon, posClass, tooltipClass, delayClass }) => (
                <div key={name} className={`hero__tech-anchor ${posClass}`}>
                  <div className={`hero__tech-bob ${delayClass}`}>
                    <div
                      tabIndex={0}
                      aria-label={name}
                      className="hero__tech-badge"
                    >
                      <Icon />
                      <span className={`hero__tooltip ${tooltipClass}`}>
                        {name}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
