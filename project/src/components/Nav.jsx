import { Link, useLocation } from 'react-router-dom'
import './Nav.css'

export default function Nav() {
  const { pathname } = useLocation()

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">Mingwen DU</Link>
        <div className="nav-links">
          <Link to="/" className={pathname === '/' ? 'active' : ''}>Work</Link>
          <Link to="/about" className={pathname === '/about' ? 'active' : ''}>About</Link>
          <a href="mailto:2427983247@qq.com">Contact</a>
        </div>
      </div>
    </nav>
  )
}
