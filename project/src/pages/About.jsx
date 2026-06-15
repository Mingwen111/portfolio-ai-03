import Footer from '../components/Footer'
import { profile } from '../data/profile'
import './About.css'

export default function About() {
  return (
    <div className="about">
      <main>
        <div className="container">

          <section className="about-header">
            <div className="about-grid">
              <div className="about-avatar">
                <div className="avatar-placeholder" />
              </div>
              <div className="about-intro">
                <h1 className="about-name">{profile.name}（{profile.brand}）</h1>
                <p className="about-role">{profile.title} · {profile.status}</p>
                <p className="about-tagline">{profile.tagline}</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Career Arc · 职业弧线</h2>
            <div className="arc-list">
              {profile.arc.map((item, i) => (
                <div key={i} className="arc-item">
                  <span className="arc-period">{item.period}</span>
                  <div className="arc-content">
                    <p className="arc-role">{item.role}</p>
                    <p className="arc-note">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <blockquote className="arc-quote">
              「环境艺术 → 技术员 → UX 设计师」这条路线不是绕弯，是积累。每一段都贡献了一种处理复杂信息的方式，最终落脚在 UX：把混乱变成可执行的结构。
            </blockquote>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Core Differentiator · 核心差异化</h2>
            <p className="about-section-desc">4 个项目，4 种「模糊」：</p>
            <ul className="diff-list">
              {profile.differentiators.map((d, i) => (
                <li key={i}>
                  <strong>{d.project}</strong>：{d.desc}
                </li>
              ))}
            </ul>
          </section>

          <section className="about-section">
            <h2 className="about-section-title">Capabilities · 能力方向</h2>
            <div className="cap-grid">
              {profile.capabilities.map((cap, i) => (
                <div key={i} className="cap-block">
                  <h4 className="cap-area">{cap.area}</h4>
                  <ul className="cap-list">
                    {cap.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="tools-bar">
              <strong>工具栈：</strong>{profile.tools.join(' · ')}
            </div>
          </section>

          <section className="about-section" style={{ borderBottom: 'none' }}>
            <h2 className="about-section-title">Get in Touch · 联系方式</h2>
            <p className="about-section-desc">目前处于 Available 状态，欢迎洽谈 UX Designer / Product Designer 相关机会。</p>
            <div className="contact-row">
              <a href={`mailto:${profile.email}`} className="btn-outline">发送邮件</a>
              <span className="contact-phone">{profile.phone}</span>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  )
}
