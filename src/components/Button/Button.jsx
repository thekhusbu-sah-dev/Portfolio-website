import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Button.css'

export default function Button({
  children,
  onClick,
  href,
  to,
  download,
  variant = 'primary',
  icon = '→',
  magnetic = false,
  type = 'button',
  className = '',
  ...rest
}) {
  const elementRef = useRef(null)
  const [isTracking, setIsTracking] = useState(false)

  const handleMouseMove = (event) => {
    if (!magnetic || !elementRef.current) return
    const rect = elementRef.current.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    const clamp = (val, min, max) => Math.min(max, Math.max(min, val))
    const offsetX = clamp(dx * 0.18, -6, 6).toFixed(2)
    const offsetY = clamp(dy * 0.22, -5, 5).toFixed(2)

    if (!isTracking) setIsTracking(true)
    elementRef.current.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`
  }

  const handleMouseLeave = () => {
    if (!magnetic || !elementRef.current) return
    setIsTracking(false)
    elementRef.current.style.transform = 'translate3d(0, 0, 0)'
  }

  const classes = [
    'ui-btn',
    `ui-btn--${variant}`,
    isTracking ? 'ui-btn--tracking' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="ui-btn__label">{children}</span>
      {icon !== null && icon !== false && (
        <span className="ui-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link
        ref={elementRef}
        to={to}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
        {...rest}
      >
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        ref={elementRef}
        href={href}
        download={download}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={classes}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={elementRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  )
}
