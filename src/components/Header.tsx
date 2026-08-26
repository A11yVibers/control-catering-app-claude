import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { BUSINESS } from '../data/business'

export default function Header() {
  const { totalPortions } = useCart()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/menu" className="brand">
          {BUSINESS.name}
        </NavLink>
        <nav className="main-nav">
          <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : '')}>
            Menu
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
            Contact
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => 'cart-link' + (isActive ? ' active' : '')}>
            Cart
            {totalPortions > 0 && <span className="cart-badge">{totalPortions}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
