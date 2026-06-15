import WorkCard from '../components/WorkCard'
import Footer from '../components/Footer'
import { tuling } from '../data/tuling'
import { nexelio } from '../data/nexelio'
import { huanxin } from '../data/huanxin'
import { ishipping } from '../data/ishipping'
import { profile } from '../data/profile'
import './Home.css'

const cases = [tuling, nexelio, huanxin, ishipping]

export default function Home() {
  return (
    <div className="home">
      <main>
        <div className="container">
          <section className="hero">
            <p className="hero-text">
              <em>{profile.tagline}</em>
            </p>
          </section>

          <div className="ticker-wrap" aria-hidden="true">
            <div className="ticker-track">
              {[...Array(3)].map((_, i) => (
                <span key={i} className="ticker-items">
                  <span>UX Design</span>
                  <span className="ticker-dot">·</span>
                  <span>Product Design</span>
                  <span className="ticker-dot">·</span>
                  <span>Information Architecture</span>
                  <span className="ticker-dot">·</span>
                  <span>Brand Redesign</span>
                  <span className="ticker-dot">·</span>
                  <span>0→1 全流程</span>
                  <span className="ticker-dot">·</span>
                  <span>B2B SaaS</span>
                  <span className="ticker-dot">·</span>
                  <span>C端体验</span>
                  <span className="ticker-dot">·</span>
                </span>
              ))}
            </div>
          </div>

          <div className="work-section">
            <p className="section-label">Selected Work</p>
            <div className="case-grid">
              {cases.map(c => (
                <WorkCard
                  key={c.slug}
                  slug={c.slug}
                  title={c.title}
                  tagline={c.tagline}
                  tags={c.tags}
                  thumb={null}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
