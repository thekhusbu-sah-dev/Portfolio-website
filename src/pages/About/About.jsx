import React, { useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import Button from '../../components/Button/Button'
import Skills from '../../sections/Skills/Skills'
import { ABOUT_CARDS, ABOUT_METRICS, ABOUT_SKILLS } from '../../data/about'
import '../../sections/About/About.css'
import './About.css'

export default function About() {
  const [isFanned, setIsFanned] = useState(false)
  const [frontIndex, setFrontIndex] = useState(0)

  const handleCardClick = (index) => {
    if (!isFanned) {
      setIsFanned(true)
      return
    }
    setFrontIndex(index)
  }

  return (
    <div className="about-page">
      {/* ───── Section 1: Page Header, Photo Stack & Full-Stack Bio ───── */}
      <section
        className="page-section-first about"
        aria-labelledby="about-page-title"
      >
        <div className="section-container">
          <SectionTitle
            badge="About"
            title="Get to know"
            highlight="me"
            id="about-page-title"
          />

          <div className="about__grid">
            <div className="about__stack-column">
              <div
                className={`about__stack${isFanned ? ' about__stack--fanned' : ''}`}
                onMouseLeave={() => setIsFanned(false)}
              >
                {ABOUT_CARDS.map((card, rawIndex) => {
                  const slotIndex =
                    (rawIndex - frontIndex + ABOUT_CARDS.length) %
                    ABOUT_CARDS.length

                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleCardClick(rawIndex)}
                      aria-label={`${card.label} — view card`}
                      className={`about__photo-card about__photo-card--slot-${slotIndex}`}
                    >
                      <img
                        src={card.src}
                        alt={card.alt}
                        loading="lazy"
                        className={`about__card-img${
                          card.objectClass ? ` ${card.objectClass}` : ''
                        }`}
                      />
                      <span className="about__card-overlay" aria-hidden="true" />
                      <span className="about__card-label">{card.label}</span>
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsFanned((prev) => !prev)}
                className="about__stack-hint"
              >
                <span className="about__hint-star" aria-hidden="true">
                  &#10022;
                </span>
                <span>
                  {isFanned
                    ? 'Click any card to bring forward'
                    : 'Hover to explore my journey'}
                </span>
              </button>
            </div>

            <div className="about__content">
              <p className="about__bio">
                Hi, I&apos;m Khusbu Sah, a Full-Stack Web Developer with 2+ years
                of production experience building scalable MERN applications and
                responsive business platforms. From clean, interactive React UIs
                to reliable Node.js, Express, and MongoDB backends, I care deeply
                about readable architecture and fast user experiences.
              </p>

              <div className="about__skills" aria-label="Core technologies">
                {ABOUT_SKILLS.map((skill) => (
                  <span key={skill} className="tech-pill">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="about__actions">
                <Button to="/projects" variant="primary" magnetic>
                  Explore Projects
                </Button>
                <Button to="/contact" variant="secondary" magnetic>
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Section 2: 4 Clean Stats Cards ───── */}
      <section className="section-block" aria-labelledby="about-stats-title">
        <div className="section-container">
          <SectionTitle
            badge="Highlights"
            title="By the"
            highlight="numbers"
            id="about-stats-title"
          />

          <div className="about-page__stats-grid">
            {ABOUT_METRICS.map(({ value, label, sublabel }) => (
              <div key={label} className="about-page__stat-card card">
                <span className="about__metric-value">{value}</span>
                <span className="about__metric-label">{label}</span>
                {sublabel && (
                  <span className="about__metric-sublabel">{sublabel}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Section 3: Full Skills Section ───── */}
      <Skills />

      {/* ───── Section 4: Education, Approach & Resume ───── */}
      <section className="section-block" aria-labelledby="about-journey-title">
        <div className="section-container">
          <SectionTitle
            badge="Background"
            title="Education &"
            highlight="Approach"
            id="about-journey-title"
          />

          <div className="about-page__journey-grid">
            <article className="page-feature-card card">
              <span className="page-feature-card__tag">Education &amp; Growth</span>
              <h3 className="page-feature-card__title">
                Bachelor of Arts &amp; Self-Driven Engineering
              </h3>
              <p className="page-feature-card__text">
                Completed my Bachelor of Arts degree while transitioning into
                software engineering through hands-on full-stack projects,
                production client builds, and continuous practice in modern
                JavaScript, React, Node.js, and database design.
              </p>
            </article>

            <article className="page-feature-card card">
              <span className="page-feature-card__tag">Architecture</span>
              <h3 className="page-feature-card__title">
                Clean UI Paired with Reliable Backends
              </h3>
              <p className="page-feature-card__text">
                I structure frontends around reusable components, consistent CSS
                design tokens, and mobile-first layouts, backed by clean REST
                APIs, schema validation, and optimized production deployments on
                Vercel and cPanel.
              </p>
            </article>
          </div>

          <div className="page-cta-center">
            <Button
              href="/resume.pdf"
              download="Khusbu_Sah_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              magnetic
            >
              Download Resume
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
