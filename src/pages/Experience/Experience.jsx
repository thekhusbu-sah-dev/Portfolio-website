import React from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import Button from '../../components/Button/Button'
import ExperienceSection from '../../sections/Experience/Experience'
import { EXPERIENCE_STRENGTHS } from '../../data/experience'
import './Experience.css'

export default function Experience() {
  return (
    <div className="experience-page">
      {/* ───── Section 1: Page Header ───── */}
      <section
        className="page-section-first"
        aria-labelledby="experience-page-title"
      >
        <div className="section-container">
          <SectionTitle
            badge="Career"
            title="Work"
            highlight="Experience"
            subtitle="Production experience building responsive web applications, REST APIs, and client-ready commercial platforms."
            id="experience-page-title"
          />
        </div>
      </section>

      {/* ───── Section 2: Wave-Curve Experience Band ───── */}
      <ExperienceSection hideTitle />

      {/* ───── Section 3: What I Bring / Strengths ───── */}
      <section className="section-block" aria-labelledby="strengths-title">
        <div className="section-container">
          <SectionTitle
            badge="Strengths"
            title="What I"
            highlight="Bring"
            id="strengths-title"
          />

          <div className="experience-page__strengths-grid">
            {EXPERIENCE_STRENGTHS.map(({ id, tag, title, description }) => (
              <article key={id} className="page-feature-card card">
                <span className="page-feature-card__tag">{tag}</span>
                <h3 className="page-feature-card__title">{title}</h3>
                <p className="page-feature-card__text">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Section 4: Resume CTA ───── */}
      <section className="section-block" aria-label="Resume download">
        <div className="section-container">
          <div className="page-cta-banner card">
            <div className="page-cta-banner__copy">
              <h2 className="page-cta-banner__title">
                Want a closer look at my background?
              </h2>
              <p className="page-cta-banner__subtitle">
                Download my latest resume covering full-stack experience,
                projects, and technical stack.
              </p>
            </div>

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
