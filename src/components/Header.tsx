import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const navItems = [
  { to: '/menu', label: 'Menu' },
  { to: '/cart', label: 'Cart' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { totalPortions } = useCart();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand" end>
          Homestead Catering
        </NavLink>
        <nav className="main-nav" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={item.to === '/cart' ? 'cart-link' : undefined}>
                  {item.label}
                  {item.to === '/cart' && (
                    <span className="cart-badge" aria-hidden="true">
                      {totalPortions}
                    </span>
                  )}
                  {item.to === '/cart' && (
                    <span className="visually-hidden">
                      {' '}
                      ({totalPortions} {totalPortions === 1 ? 'portion' : 'portions'} in cart)
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
