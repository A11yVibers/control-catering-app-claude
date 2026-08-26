import { useState, type FormEvent } from 'react'
import { generateMessageId, saveContactMessage } from '../utils/invoice'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Name is required.'
    if (!EMAIL_RE.test(email)) errs.email = 'Enter a valid email address.'
    if (!message.trim()) errs.message = 'Please enter a message.'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    saveContactMessage({
      id: generateMessageId(),
      submittedAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    })
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="page contact-page">
      <h1>Contact us</h1>
      <div className="contact-grid">
        <section className="contact-info">
          <h2>Reach us directly</h2>
          <ul className="contact-list">
            <li>
              <span className="contact-icon" aria-hidden="true">📞</span>
              <a href="tel:+15551234567">(555) 123-4567</a>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">✉️</span>
              <a href="mailto:hello@homestyletablecatering.example">hello@homestyletablecatering.example</a>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">📸</span>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                @homestyletablecatering on Instagram
              </a>
            </li>
            <li>
              <span className="contact-icon" aria-hidden="true">👍</span>
              <a href="https://facebook.com/" target="_blank" rel="noreferrer">
                Homestyle Table Catering on Facebook
              </a>
            </li>
          </ul>
          <p className="form-hint">
            Prefer to write instead? Send a message using the form and we&rsquo;ll get back to you within a couple of
            business days.
          </p>
        </section>

        <section>
          <h2>Send a message</h2>
          {submitted && <p className="form-success">Thanks for reaching out! We&rsquo;ll be in touch soon.</p>}
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div className="form-row">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
            <div className="form-row">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>
            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}
