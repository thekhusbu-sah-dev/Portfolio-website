import React, { useEffect, useRef } from 'react'
import Button from '../Button/Button'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    closeBtnRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  const {
    title,
    category,
    problem,
    features,
    techStack,
    image,
    imageAlt,
    liveUrl,
    githubUrl,
  } = project

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={handleBackdropClick}
    >
      <div className="project-modal__dialog card">
        <div className="project-modal__media">
          <img
            src={image}
            alt={imageAlt}
            className="project-modal__img"
          />
          <span className="project-modal__media-fade" aria-hidden="true" />

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="project-modal__close"
          >
            &times;
          </button>
        </div>

        <div className="project-modal__body">
          <div className="project-modal__header">
            <span className="project-modal__category">{category}</span>
            <h3 id="project-modal-title" className="project-modal__title">
              {title}
            </h3>

            <div className="project-modal__tech" aria-label="Tech stack">
              {techStack.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__subtitle">Problem &amp; Solution</h4>
            <p className="project-modal__text">{problem}</p>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__subtitle">Key Features</h4>
            <ul className="project-modal__features">
              {features.map((feature) => (
                <li key={feature} className="project-modal__feature-item">
                  <span className="project-modal__feature-dot" aria-hidden="true">
                    &#9656;
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__actions">
            {liveUrl ? (
              <Button
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Live Demo
              </Button>
            ) : (
              <Button
                variant="primary"
                disabled
                title="Live demo link available on request"
              >
                Live Demo
              </Button>
            )}

            {githubUrl ? (
              <Button
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                GitHub Code
              </Button>
            ) : (
              <Button
                variant="secondary"
                disabled
                title="Private client repository"
              >
                GitHub Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
