import React from 'react'
import Button from '../Button/Button'
import './ProjectCard.css'

function GitHubIcon() {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default function ProjectCard({
  project,
  index = 0,
  isVisible = true,
  onSelect,
}) {
  const {
    title,
    category,
    shortDesc,
    problem,
    techStack,
    image,
    imageAlt,
    liveUrl,
    githubUrl,
  } = project

  const handleOpenModal = () => {
    if (onSelect) onSelect(project)
  }

  const handleLinkClick = (event) => {
    event.stopPropagation()
  }

  return (
    <article
      className={`project-card card project-card--delay-${index}${
        isVisible ? ' project-card--visible' : ''
      }`}
      aria-label={title}
      onClick={handleOpenModal}
    >
      {/* ───── Resting State: Preview Image, Title, 1-Line Desc, Tech Pills & Icons ───── */}
      <div className="project-card__media">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="project-card__img"
        />
        <span className="project-card__media-fade" aria-hidden="true" />
        <span className="project-card__category-badge">{category}</span>
      </div>

      <div className="project-card__resting">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__short-desc">{shortDesc}</p>

        <div className="project-card__resting-footer">
          <div className="project-card__tech-row">
            {techStack.slice(0, 3).map((item) => (
              <span key={item} className="tech-pill">
                {item}
              </span>
            ))}
          </div>

          <div className="project-card__icon-links">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="project-card__icon-link"
                aria-label={`${title} live demo`}
                title="Live Demo"
              >
                <ExternalIcon />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="project-card__icon-link"
                aria-label={`${title} GitHub repository`}
                title="GitHub Repository"
              >
                <GitHubIcon />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ───── Hover-Reveal Gradient Overlay ───── */}
      <div className="project-card__overlay">
        <div className="project-card__overlay-inner">
          <div className="project-card__overlay-top">
            <span className="project-card__arrow-badge" aria-hidden="true">
              &#8599;
            </span>
          </div>

          <div className="project-card__overlay-body">
            <h3 className="project-card__overlay-title">{title}</h3>
            <p className="project-card__overlay-desc">{problem}</p>

            <div className="project-card__overlay-tech">
              {techStack.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="project-card__overlay-actions">
            <Button
              variant="primary"
              onClick={(event) => {
                event.stopPropagation()
                handleOpenModal()
              }}
            >
              View Details
            </Button>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="project-card__overlay-github"
                aria-label={`${title} GitHub repository`}
                title="View Source on GitHub"
              >
                <GitHubIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
