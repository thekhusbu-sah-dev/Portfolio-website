import React, { useEffect, useRef, useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import ProjectCard from '../../components/ProjectCard/ProjectCard'
import ProjectModal from '../../components/ProjectModal/ProjectModal'
import { PROJECTS, PROJECT_FILTERS } from '../../data/projects'
import './Projects.css'

export default function Projects() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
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
      { threshold: 0.12 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-block projects"
      aria-labelledby="projects-title"
    >
      <div className="section-container">
        <SectionTitle
          badge="Portfolio"
          title="Selected &"
          highlight="Latest Projects"
          subtitle="A curated collection of full-stack web applications, commercial platforms, and responsive user experiences."
          id="projects-title"
        />

        {/* ───── Centered 3-Tab Category Filter ───── */}
        <div
          className="projects__filters"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((project) => project.category === category).length
            const isActive = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`projects__filter-btn${
                  isActive ? ' projects__filter-btn--active' : ''
                }`}
              >
                {category} ({count})
              </button>
            )
          })}
        </div>

        {/* ───── Responsive 3-Column Project Grid ───── */}
        <div key={activeCategory} className="projects__grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isVisible={isVisible}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
