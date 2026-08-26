import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';

const OWNER_EMAIL = 'orders@homesteadcatering.example';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  usePageTitle('Contact');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmation, setConfirmation] = useState('');
  const statusRef = useRef<HTMLParagraphElement>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Enter your name.';
    if (!email.trim()) next.email = 'Enter your email address.';
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!message.trim()) next.message = 'Enter a message.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setConfirmation('');
      return;
    }

    const subject = encodeURIComponent(`Message from ${name.trim()} via website`);
    const body = encodeURIComponent(`${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;

    setConfirmation('Your email application should now open with your message ready to send.');
    statusRef.current?.focus();
  };

  return (
    <>
      <div className="page-header">
        <h1>Contact us</h1>
        <p>Reach out with questions about the menu, custom orders, or an upcoming pickup.</p>
      </div>

      <div className="contact-grid">
        <section aria-labelledby="contact-methods-heading">
          <h2 id="contact-methods-heading">Other ways to reach us</h2>
          <ul className="contact-methods">
            <li>
              <a href="tel:+15551234567">Call (555) 123-4567</a>
            </li>
            <li>
              <a href={`mailto:${OWNER_EMAIL}`}>Email {OWNER_EMAIL}</a>
            </li>
            <li>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Message us on Instagram (opens in a new tab)
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                Message us on Facebook (opens in a new tab)
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">Send a message</h2>
          <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite">
            {confirmation}
          </p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                onChange={(event) => setName(event.target.value)}
              />
              {errors.name && (
                <p id="contact-name-error" className="error">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-email">Your email address</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={email}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                onChange={(event) => setEmail(event.target.value)}
              />
              {errors.email && (
                <p id="contact-email-error" className="error">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                value={message}
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                onChange={(event) => setMessage(event.target.value)}
              />
              {errors.message && (
                <p id="contact-message-error" className="error">
                  {errors.message}
                </p>
              )}
            </div>
            <p className="hint">Sending a message opens your email application with the message pre-filled.</p>
            <button type="submit" className="button button-primary">
              Send message
            </button>
          </form>
        </section>
      </div>
    </>
  );
}
