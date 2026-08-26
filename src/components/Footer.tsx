import { BUSINESS } from '../data/business'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <strong>{BUSINESS.name}</strong>
          <p>{BUSINESS.address}</p>
        </div>
        <div>
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          <p>
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </p>
        </div>
        <div className="social-links">
          <a href={BUSINESS.social.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={BUSINESS.social.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
      <p className="site-footer__copy">
        &copy; {new Date().getFullYear()} {BUSINESS.name}. All orders prepared to order for pickup only.
      </p>
    </footer>
  )
}
