import React, { useState } from 'react'
import SectionTitle from '../../components/SectionTitle/SectionTitle'
import Button from '../../components/Button/Button'
import './Contact.css'

const DIRECT_LINKS = [
  {
    label: 'Email',
    value: 'sahkhusbu393@gmail.com',
    href: 'mailto:sahkhusbu393@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'thekhusbu-sah-dev',
    href: 'https://github.com/thekhusbu-sah-dev',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/khusbu-sah-web-developer-713a98399',
    href: 'https://www.linkedin.com/in/khusbu-sah-web-developer-713a98399',
  },
]

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
}

const INITIAL_ERRORS = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
}

function validateForm(fields) {
  const errs = { ...INITIAL_ERRORS }

  if (!fields.firstName.trim()) {
    errs.firstName = 'First name is required.'
  }

  if (!fields.lastName.trim()) {
    errs.lastName = 'Last name is required.'
  }

  if (!fields.email.trim()) {
    errs.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errs.email = 'Please enter a valid email address.'
  }

  if (!fields.message.trim()) {
    errs.message = 'Please enter your message.'
  } else if (fields.message.trim().length < 15) {
    errs.message = 'Message should be at least 15 characters.'
  }

  return errs
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [status, setStatus] = useState('idle')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (status === 'error') {
      setStatus('idle')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateForm(form)
    if (Object.values(validationErrors).some(Boolean)) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')

    try {
      const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL
      const payload = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      }

      if (apiEndpoint) {
        const response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!response.ok) {
          throw new Error('Failed to submit contact form')
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800))
      }

      setStatus('success')
      setForm(INITIAL_FORM)
      setErrors(INITIAL_ERRORS)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="section-block contact"
      aria-labelledby="contact-title"
    >
      <div className="section-container">
        <SectionTitle
          badge="Contact"
          title="Let's work"
          highlight="together"
          id="contact-title"
        />

        <div className="contact__stage">
          <div className="contact__backdrop-word" aria-hidden="true">
            CONTACT
          </div>

          <div className="contact__card card">
            {status === 'success' ? (
              <div className="contact__success" role="alert">
                <span className="contact__success-icon" aria-hidden="true">
                  &#10003;
                </span>
                <h3 className="contact__success-title">Message Received</h3>
                <p className="contact__success-text">
                  Thanks for reaching out. I usually respond within 24 hours.
                </p>
                <Button variant="secondary" onClick={() => setStatus('idle')}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                className="contact__form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="contact__form-grid">
                  {/* ───── Left Column: Minimal Bottom-Border Inputs ───── */}
                  <div className="contact__col-left">
                    <div className="contact__field">
                      <label htmlFor="contact-first-name" className="contact__label">
                        First Name <span className="contact__required">*</span>
                      </label>
                      <input
                        id="contact-first-name"
                        name="firstName"
                        type="text"
                        value={form.firstName}
                        onChange={handleChange}
                        className={`contact__line-input${
                          errors.firstName ? ' contact__line-input--error' : ''
                        }`}
                        placeholder="Jane"
                        autoComplete="given-name"
                        aria-required="true"
                      />
                      {errors.firstName && (
                        <span className="contact__error" role="alert">
                          {errors.firstName}
                        </span>
                      )}
                    </div>

                    <div className="contact__field">
                      <label htmlFor="contact-last-name" className="contact__label">
                        Last Name <span className="contact__required">*</span>
                      </label>
                      <input
                        id="contact-last-name"
                        name="lastName"
                        type="text"
                        value={form.lastName}
                        onChange={handleChange}
                        className={`contact__line-input${
                          errors.lastName ? ' contact__line-input--error' : ''
                        }`}
                        placeholder="Doe"
                        autoComplete="family-name"
                        aria-required="true"
                      />
                      {errors.lastName && (
                        <span className="contact__error" role="alert">
                          {errors.lastName}
                        </span>
                      )}
                    </div>

                    <div className="contact__field">
                      <label htmlFor="contact-email" className="contact__label">
                        Email <span className="contact__required">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className={`contact__line-input${
                          errors.email ? ' contact__line-input--error' : ''
                        }`}
                        placeholder="jane@company.com"
                        autoComplete="email"
                        aria-required="true"
                      />
                      {errors.email && (
                        <span className="contact__error" role="alert">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ───── Right Column: Message, Direct Links & Submit CTA ───── */}
                  <div className="contact__col-right">
                    <div className="contact__field contact__field--grow">
                      <label htmlFor="contact-message" className="contact__label">
                        Message <span className="contact__required">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        className={`contact__line-input contact__textarea${
                          errors.message ? ' contact__line-input--error' : ''
                        }`}
                        placeholder="Type your message here..."
                        aria-required="true"
                      />
                      {errors.message && (
                        <span className="contact__error" role="alert">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <div className="contact__bottom">
                      <div className="contact__meta">
                        <div className="contact__links">
                          {DIRECT_LINKS.map(({ label, value, href }) => (
                            <a
                              key={label}
                              href={href}
                              target={href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="contact__link"
                            >
                              <span className="contact__link-label">{label}:</span>{' '}
                              <span className="contact__link-value">{value}</span>
                            </a>
                          ))}
                        </div>
                        <p className="contact__note">
                          I usually respond within 24 hours.
                        </p>
                      </div>

                      {status === 'error' && (
                        <p className="contact__submit-error" role="alert">
                          Unable to send message right now. Please try again or email me directly.
                        </p>
                      )}

                      <Button
                        type="submit"
                        variant="primary"
                        magnetic
                        disabled={status === 'submitting'}
                        className="contact__submit"
                      >
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
