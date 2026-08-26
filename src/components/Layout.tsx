import { NavLink, Outlet } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Layout() {
  const { lines } = useCart()
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0)

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <NavLink to="/" className="brand" end>
            <span className="brand-mark">🍲</span>
            <span>Homestyle Table Catering</span>
          </NavLink>
          <nav className="main-nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Menu
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contact
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active cart-link' : 'cart-link')}>
              Cart
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="site-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>&copy; {new Date().getFullYear()} Homestyle Table Catering. Homemade meals, made to order.</p>
      </footer>
    </div>
  )
}
