import { useState, type FormEvent } from 'react'
import { BUSINESS } from '../data/business'

interface MessageForm {
  name: string
  email: string
  message: string
}

const MESSAGES_STORAGE_KEY = 'homestyle-messages-v1'

function saveMessage(entry: MessageForm & { submittedAt: string }) {
  try {
    const raw = localStorage.getItem(MESSAGES_STORAGE_KEY)
    const all = raw ? JSON.parse(raw) : []
    all.push(entry)
    localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(all))
  } catch {
    // ignore storage errors
  }
}

export default function ContactPage() {
  const [form, setForm] = useState<MessageForm>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  function update<K extends keyof MessageForm>(key: K, value: MessageForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.message.trim()) next.message = 'Message cannot be empty.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    saveMessage({ ...form, submittedAt: new Date().toISOString() })
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="page contact-page">
      <h1>Contact Us</h1>
      <p>We'd love to hear from you — reach out however is easiest.</p>

      <section className="contact-methods">
        <a className="contact-method" href={BUSINESS.phoneHref}>
          Call {BUSINESS.phone}
        </a>
        <a className="contact-method" href={`mailto:${BUSINESS.email}`}>
          Email {BUSINESS.email}
        </a>
        <a className="contact-method" href={BUSINESS.social.instagram} target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a className="contact-method" href={BUSINESS.social.facebook} target="_blank" rel="noreferrer">
          Facebook
        </a>
      </section>

      <section className="contact-form-section">
        <h2>Send a message</h2>
        {submitted && (
          <p className="form-success" role="status">
            Thanks! Your message has been received. We'll get back to you soon.
          </p>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" value={form.name} onChange={(e) => update('name', e.target.value)} />
          {errors.name && <p className="form-error">{errors.name}</p>}

          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            rows={5}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
          />
          {errors.message && <p className="form-error">{errors.message}</p>}

          <button type="submit" className="btn btn-primary">
            Send message
          </button>
        </form>
      </section>
    </div>
  )
}
