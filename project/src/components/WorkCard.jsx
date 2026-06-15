import { Link } from 'react-router-dom'
import './WorkCard.css'

export default function WorkCard({ slug, title, tagline, tags, thumb }) {
  return (
    <Link to={`/work/${slug}`} className="work-card">
      <div className="work-card-thumb">
        {thumb
          ? <img src={thumb} alt={title} />
          : <div className="work-card-placeholder" />
        }
      </div>
      <div className="work-card-body">
        <h3 className="work-card-title">{title}</h3>
        <p className="work-card-tagline">{tagline}</p>
        <div className="work-card-tags">
          {tags.map(t => <span key={t} className="work-card-tag">{t}</span>)}
        </div>
      </div>
    </Link>
  )
}
