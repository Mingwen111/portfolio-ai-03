import { Link } from 'react-router-dom'
import './CaseNav.css'

export default function CaseNav({ prevCase, nextCase }) {
  return (
    <div className="case-nav">
      {prevCase ? (
        <Link to={`/work/${prevCase.slug}`} className="case-nav-side prev">
          <span className="case-nav-label">← 上一个</span>
          <span className="case-nav-title">{prevCase.title}</span>
        </Link>
      ) : (
        <Link to="/" className="case-nav-side prev">
          <span className="case-nav-label">← 所有案例</span>
          <span className="case-nav-title">Work</span>
        </Link>
      )}

      {nextCase ? (
        <Link to={`/work/${nextCase.slug}`} className="case-nav-side next">
          <span className="case-nav-label">下一个 →</span>
          <span className="case-nav-title">{nextCase.title}</span>
        </Link>
      ) : (
        <Link to="/" className="case-nav-side next">
          <span className="case-nav-label">所有案例 →</span>
          <span className="case-nav-title">Work</span>
        </Link>
      )}
    </div>
  )
}
