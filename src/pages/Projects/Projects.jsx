import React from 'react'
import Button from '../../components/Button/Button'
import ProjectsSection from '../../sections/Projects/Projects'
import './Projects.css'

export default function Projects() {
  return (
    <div className="projects-page">
      {/* ───── Section 1 & 2: Header, 3 Dynamic Filter Tabs, 3-Col Grid & Modal ───── */}
      <div className="page-section-first">
        <ProjectsSection />
      </div>

      {/* ───── Section 3: Mini CTA Banner ───── */}
      <section className="section-block" aria-label="Project inquiry call to action">
        <div className="section-container">
          <div className="page-cta-banner card">
            <div className="page-cta-banner__copy">
              <h2 className="page-cta-banner__title">
                Have a project or role in mind?
              </h2>
              <p className="page-cta-banner__subtitle">
                I&apos;m available for Full-Stack and Frontend Developer roles as
                well as select commercial web builds.
              </p>
            </div>

            <Button to="/contact" variant="primary" magnetic>
              Let&apos;s Connect
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
