import React, { useEffect, useRef, useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import { SKILL_CATEGORIES } from '../../data/skills'
import './Skills.css'

function SkillProgressBar({ name, level, isVisible, cardIndex }) {
  const [displayLevel, setDisplayLevel] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => setDisplayLevel(level))
      return () => cancelAnimationFrame(frame)
    }

    let rafId = 0
    const duration = 1000
    const staggerDelay = cardIndex * 80

    const delayTimer = setTimeout(() => {
      const startTime = performance.now()

      const tick = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setDisplayLevel(Math.round(level * eased))

        if (progress < 1) {
          rafId = requestAnimationFrame(tick)
        }
      }

      rafId = requestAnimationFrame(tick)
    }, staggerDelay)

    return () => {
      clearTimeout(delayTimer)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [isVisible, level, cardIndex])

  return (
    <div className="skills__item">
      <div className="skills__item-header">
        <span className="skills__item-name">{name}</span>
        <span className="skills__item-percent">{displayLevel}%</span>
      </div>

      <div
        className="skills__bar-track"
        role="progressbar"
        aria-label={name}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span
          className="skills__bar-fill"
          data-level={level}
        />
      </div>
    </div>
  )
}

export default function Skills() {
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
      id="skills"
      ref={sectionRef}
      className="section-block skills"
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <SectionTitle
          badge="Skills"
          title="Tech stack"
          highlight="I work with"
          id="skills-title"
        />

        <div className="skills__grid">
          {SKILL_CATEGORIES.map(({ id, title, tag, type, description, items }, cardIndex) => (
            <article
              key={id}
              className={`skills__card card skills__card--delay-${cardIndex}${
                isVisible ? ' skills__card--visible' : ''
              }`}
            >
              <header className="skills__card-header">
                <h3 className="skills__card-title">{title}</h3>
                <span className="skills__card-tag" aria-hidden="true">
                  {tag}
                </span>
              </header>

              {type === 'bars' ? (
                <div className="skills__bars">
                  {items.map((item) => (
                    <SkillProgressBar
                      key={item.name}
                      name={item.name}
                      level={item.level}
                      isVisible={isVisible}
                      cardIndex={cardIndex}
                    />
                  ))}
                </div>
              ) : (
                <div className="skills__pills-wrap">
                  {description && <p className="skills__card-desc">{description}</p>}
                  <div className="skills__badges">
                    {items.map((item) => (
                      <span key={item.name} className="tech-pill">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
