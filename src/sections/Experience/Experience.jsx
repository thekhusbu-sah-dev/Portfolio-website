import React, { useEffect, useRef, useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import { EXPERIENCES } from '../../data/experience'
import './Experience.css'

export default function Experience({ hideTitle = false }) {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = sectionRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="experience"
      aria-labelledby="experience-title"
    >
      {/* Top Organic Wave Transition */}
      <div className="experience__wave experience__wave--top" aria-hidden="true">
        <svg
          className="experience__wave-svg"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
        >
          <path
            className="experience__wave-path"
            d="M0,48 C240,96 480,0 720,44 C960,88 1200,12 1440,52 L1440,96 L0,96 Z"
          />
          <path
            className="experience__wave-stroke"
            d="M0,48 C240,96 480,0 720,44 C960,88 1200,12 1440,52"
            fill="none"
          />
        </svg>
      </div>

      <div className="experience__band">
        <div className="section-container">
          {!hideTitle && (
            <SectionTitle
              badge="Experience"
              title="Work"
              highlight="Experience"
              id="experience-title"
            />
          )}

          <div className="experience__grid">
            {EXPERIENCES.map(
              ({ id, role, company, location, badge, bullets, tech }, index) => (
                <article
                  key={id}
                  className={`experience__card card experience__card--delay-${index}${
                    isVisible ? ' experience__card--visible' : ''
                  }`}
                >
                  <div className="experience__top-row">
                    <span className="experience__badge">{badge}</span>
                  </div>

                  <header className="experience__header">
                    <h3 className="experience__role">{role}</h3>
                    <p className="experience__company">
                      {company}
                      {location ? ` · ${location}` : ''}
                    </p>
                  </header>

                  <ul className="experience__bullets">
                    {bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="experience__bullet">
                        <span className="experience__bullet-marker" aria-hidden="true">
                          &#9656;
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="experience__tech" aria-label="Technologies used">
                    {tech.map((item) => (
                      <span key={item} className="tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </div>

      {/* Bottom Organic Wave Transition */}
      <div className="experience__wave experience__wave--bottom" aria-hidden="true">
        <svg
          className="experience__wave-svg"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
        >
          <path
            className="experience__wave-path"
            d="M0,44 C260,0 500,88 740,46 C980,4 1210,80 1440,38 L1440,0 L0,0 Z"
          />
          <path
            className="experience__wave-stroke"
            d="M0,44 C260,0 500,88 740,46 C980,4 1210,80 1440,38"
            fill="none"
          />
        </svg>
      </div>
    </section>
  )
}
