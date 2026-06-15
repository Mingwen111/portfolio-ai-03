import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <span className="footer-name">Ming · Mingwen DU</span>
          <Link to="/" className="footer-back">← Back to Work</Link>
        </div>
      </div>
    </footer>
  )
}
