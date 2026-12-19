import React, { useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import Button from '../../components/Button/Button'
import { ABOUT_CARDS, ABOUT_METRICS, ABOUT_SKILLS } from '../../data/about'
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
    <section id="about" className="section-block about" aria-labelledby="about-title">
      <div className="section-container">
        <SectionTitle
          badge="About Me"
          title="A little"
          highlight="about me"
          id="about-title"
        />

        <div className="about__grid">
          {/* ───── Left Column: Dark-Themed Interactive 5-Image Card Stack ───── */}
          <div className="about__stack-column">
            <div
              className={`about__stack${isFanned ? ' about__stack--fanned' : ''}`}
              onMouseLeave={() => setIsFanned(false)}
            >
              {ABOUT_CARDS.map((card, rawIndex) => {
                const slotIndex =
                  (rawIndex - frontIndex + ABOUT_CARDS.length) % ABOUT_CARDS.length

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

          {/* ───── Right Column: Bio, 2x2 Stats Grid, Skills & Reusable Button ───── */}
          <div className="about__content">
            <p className="about__bio">
              Hi, I&apos;m Khushbu, a Full-Stack Developer who loves building
              interactive, scalable web applications and crafting user-centric
              digital experiences. From front-end interfaces that feel alive to
              robust back-end systems, I turn complex problems into clean,
              high-performance code.
            </p>

            <div className="about__metrics">
              {ABOUT_METRICS.map(({ value, label, sublabel }) => (
                <div key={label} className="about__metric-card card">
                  <span className="about__metric-value">{value}</span>
                  <span className="about__metric-label">{label}</span>
                  {sublabel && (
                    <span className="about__metric-sublabel">{sublabel}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="about__skills" aria-label="Core technologies">
              {ABOUT_SKILLS.map((skill) => (
                <span key={skill} className="tech-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div className="about__actions">
              <Button to="/projects" variant="primary" magnetic>
                View My Work
              </Button>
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
      </div>
    </section>
  )
}
