export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Homestead Catering</p>
          <address style={{ fontStyle: 'normal' }}>
            412 Maple Street, Riverton, ST 55001
            <br />
            <a href="tel:+15551234567">(555) 123-4567</a>
            <br />
            <a href="mailto:orders@homesteadcatering.example">orders@homesteadcatering.example</a>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="visually-hidden">Site links</h2>
          <ul>
            <li>
              <a href="#/menu">Menu</a>
            </li>
            <li>
              <a href="#/cart">Cart</a>
            </li>
            <li>
              <a href="#/about">About</a>
            </li>
            <li>
              <a href="#/contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="visually-hidden">Follow us</h2>
          <ul className="contact-methods">
            <li>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                Instagram (opens in a new tab)
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                Facebook (opens in a new tab)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="site-footer__inner" style={{ paddingTop: 0 }}>
        <small>Pickup only. Orders must be placed 2–14 days before your pickup date.</small>
      </div>
    </footer>
  );
}
