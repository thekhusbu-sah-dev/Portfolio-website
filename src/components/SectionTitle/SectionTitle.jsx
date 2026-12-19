import React from 'react'
import './SectionTitle.css'

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
      className="section-title-block__star-svg"
    >
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  )
}

export default function SectionTitle({
  badge,
  title,
  highlight,
  subtitle,
  id,
}) {
  return (
    <header className="section-title-block">
      {badge && (
        <span className="section-title-block__badge">{badge}</span>
      )}

      <h2 id={id} className="section-title-block__heading">
        {title}
        {highlight && (
          <>
            {' '}
            <span className="section-title-block__highlight">{highlight}</span>
          </>
        )}
      </h2>

      {/* Animated Gradient Underline + Glowing Center Star */}
      <div className="section-title-block__divider" aria-hidden="true">
        <span className="section-title-block__line" />
        <span className="section-title-block__star">
          <SparkleIcon />
        </span>
        <span className="section-title-block__line" />
      </div>

      {subtitle && (
        <p className="section-title-block__subtitle">{subtitle}</p>
      )}
    </header>
  )
}
