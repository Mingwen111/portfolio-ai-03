import Placeholder from '../../components/Placeholder'
import CaseNav from '../../components/CaseNav'
import Footer from '../../components/Footer'
import './CasePage.css'

/* ─── Narrow text components (stay in 720px column) ─────────── */

function SectionBody({ body }) {
  if (!body) return null
  return body.map((para, i) => <p key={i} className="case-p">{para}</p>)
}

function QuoteBlock({ quotes }) {
  if (!quotes) return null
  return (
    <div className="quote-list">
      {quotes.map((q, i) => (
        <div key={i} className="quote-item">
          <blockquote className="case-quote">"{q.text}"</blockquote>
          {q.insight && <p className="quote-insight">→ {q.insight}</p>}
          {q.author && <p className="quote-author">— {q.author}</p>}
        </div>
      ))}
    </div>
  )
}

function PainPoints({ painPoints }) {
  if (!painPoints) return null
  return (
    <div className="pain-list">
      {painPoints.map((p, i) => (
        <div key={i} className="pain-item">
          <strong>{p.label}</strong>
          <span>{p.desc}</span>
        </div>
      ))}
    </div>
  )
}

function RetainedList({ retained }) {
  if (!retained) return null
  return (
    <ol className="retained-list">
      {retained.map((item, i) => <li key={i}>{item}</li>)}
    </ol>
  )
}

function ScreensList({ screens }) {
  if (!screens) return null
  return (
    <div className="screens-list">
      {screens.map((s, i) => (
        <div key={i} className="screen-item">
          <strong className="screen-label">{s.label}</strong>
          <p className="screen-desc">{s.desc}</p>
        </div>
      ))}
    </div>
  )
}

function FlowList({ flows }) {
  if (!flows) return null
  return (
    <div className="flow-list">
      {flows.map((f, i) => (
        <div key={i} className="flow-item">
          <h4 className="flow-name">{f.name}</h4>
          <ol className="flow-steps">
            {f.steps.map((step, j) => <li key={j}>{step}</li>)}
          </ol>
        </div>
      ))}
    </div>
  )
}

function DecisionList({ decisions }) {
  if (!decisions) return null
  return (
    <div className="decision-list">
      {decisions.map((d, i) => (
        <div key={i} className="decision-item">
          <h4 className="decision-title">{d.title}</h4>
          <p className="decision-problem"><strong>问题：</strong>{d.problem}</p>
          <p className="decision-solution"><strong>解法：</strong>{d.solution}</p>
        </div>
      ))}
    </div>
  )
}

function FindingsList({ findings }) {
  if (!findings) return null
  return (
    <div className="findings-list">
      {findings.map((f, i) => (
        <div key={i} className="finding-item">
          <h4 className="finding-path">{f.path}</h4>
          <p className="finding-issue"><strong>发现：</strong>{f.issue}</p>
          <p className="finding-fix"><strong>调整：</strong>{f.fix}</p>
        </div>
      ))}
    </div>
  )
}

function PriorityList({ priority, caption }) {
  if (!priority) return null
  return (
    <div className="priority-block">
      <ol className="priority-list">
        {priority.map((item, i) => <li key={i}>{item}</li>)}
      </ol>
      {caption && <p className="priority-caption">{caption}</p>}
    </div>
  )
}

function ProblemsList({ problems }) {
  if (!problems) return null
  return (
    <div className="problems-list">
      {problems.map((p, i) => (
        <div key={i} className="problem-item">
          <strong className="problem-label">{p.label}</strong>
          <p className="problem-desc">{p.desc}</p>
        </div>
      ))}
    </div>
  )
}

function StatsList({ stats }) {
  if (!stats) return null
  return (
    <div className="stats-row">
      {stats.map((s, i) => (
        <div key={i} className="stat-item">
          <span className="stat-value">{s.value}</span>
          <span className="stat-desc">{s.desc}</span>
        </div>
      ))}
    </div>
  )
}

/* ─── Full-width content components (outside 720px column) ───── */

function TableBlock({ headers, rows, caption }) {
  if (!headers) return null
  return (
    <div className="fw-block table-wrap">
      <table className="case-table">
        <thead>
          <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="table-caption">{caption}</p>}
    </div>
  )
}

function JourneyMaps({ journeys }) {
  if (!journeys) return null
  return (
    <div className="fw-block journey-maps">
      {journeys.map((j, i) => (
        <div key={i} className="journey-block">
          <h4 className="journey-role">{j.role}</h4>
          <div className="table-wrap">
            <table className="case-table">
              <thead>
                <tr><th>阶段</th><th>痛点</th><th>机会点</th></tr>
              </thead>
              <tbody>
                {j.rows.map((row, k) => (
                  <tr key={k}>
                    <td>{row.stage}</td>
                    <td>{row.pain}</td>
                    <td>{row.opportunity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

function ComparisonTable({ comparison }) {
  if (!comparison) return null
  return (
    <div className="fw-block table-wrap">
      <table className="case-table">
        <thead>
          <tr>{comparison.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {comparison.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => <td key={j}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StrategyTable({ strategies }) {
  if (!strategies) return null
  return (
    <div className="fw-block table-wrap">
      <table className="case-table">
        <thead>
          <tr><th>策略</th><th>对应障碍</th><th>落地位置</th></tr>
        </thead>
        <tbody>
          {strategies.map((s, i) => (
            <tr key={i}>
              <td>{s.strategy}</td>
              <td>{s.barrier}</td>
              <td>{s.placement}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function CompetitorsList({ competitors, insight }) {
  if (!competitors) return null
  return (
    <div className="fw-block competitors-block">
      <div className="competitors-grid">
        {competitors.map((c, i) => (
          <div key={i} className="competitor-item">
            <h4 className="competitor-name">{c.name}</h4>
            <p className="competitor-pros"><strong>✓ 做对了：</strong>{c.pros}</p>
            <p className="competitor-cons"><strong>✗ 缺口：</strong>{c.cons}</p>
          </div>
        ))}
      </div>
      {insight && <p className="competitor-insight">{insight}</p>}
    </div>
  )
}

function StepsList({ steps, caption }) {
  if (!steps) return null
  return (
    <div className="fw-block steps-block">
      <div className="steps-grid">
        {steps.map((s, i) => (
          <div key={i} className="step-item">
            <span className="step-num">{s.num}</span>
            <h4 className="step-title">{s.title}</h4>
            <p className="step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
      {caption && <p className="steps-caption">{caption}</p>}
    </div>
  )
}

function CardsList({ cards }) {
  if (!cards) return null
  return (
    <div className="fw-block cards-grid">
      {cards.map((c, i) => (
        <div key={i} className="why-card">
          <h4 className="why-card-title">{c.title}</h4>
          <p className="why-card-sub">{c.subtitle}</p>
          <p className="why-card-desc">{c.desc}</p>
          <p className="why-card-target">{c.target}</p>
        </div>
      ))}
    </div>
  )
}

/* ─── Section renderer ─────────────────────────────────────── */

function CaseSection({ section }) {
  const isHighlight = section.highlight
  // These components "own" the caption, so don't repeat it in narrow
  const captionOwnedByFw = section.type === 'table' || section.steps

  return (
    <section className={`case-section ${isHighlight ? 'case-section--highlight' : ''}`}>

      {/* ── Section heading — full container width, text-align center ── */}
      <h2 className="case-section-heading">{section.heading}</h2>

      {/* ── Narrow text column (720px centered) ── */}
      <div className="narrow">
        {section.type === 'research' && section.method && (
          <p className="case-method">{section.method}</p>
        )}

        <SectionBody body={section.body} />
        <QuoteBlock quotes={section.quotes} />
        <PainPoints painPoints={section.painPoints} />
        <RetainedList retained={section.retained} />
        <ScreensList screens={section.screens} />
        <FlowList flows={section.flows} />
        <DecisionList decisions={section.decisions} />
        <FindingsList findings={section.findings} />
        <PriorityList priority={section.priority} />
        <ProblemsList problems={section.problems} />
        <StatsList stats={section.stats} />

        {section.architecture && (
          <div className="arch-bar"><code>{section.architecture}</code></div>
        )}
        {section.architectureCaption && (
          <p className="section-caption">{section.architectureCaption}</p>
        )}
        {section.insight && !section.competitors && (
          <p className="section-insight">{section.insight}</p>
        )}
        {!captionOwnedByFw && section.caption && (
          <p className="section-caption">{section.caption}</p>
        )}
      </div>

      {/* ── Full-width content (outside narrow) ── */}
      {section.media && (
        <div className="fw-block img-block">
          <Placeholder aspect={section.media.aspect || '16/9'} label={section.media.label} />
        </div>
      )}
      {section.type === 'table' && (
        <TableBlock headers={section.headers} rows={section.rows} caption={section.caption} />
      )}
      {section.journeys && <JourneyMaps journeys={section.journeys} />}
      {section.comparison && <ComparisonTable comparison={section.comparison} />}
      {section.strategies && <StrategyTable strategies={section.strategies} />}
      {section.competitors && (
        <CompetitorsList competitors={section.competitors} insight={section.insight} />
      )}
      {section.steps && <StepsList steps={section.steps} caption={section.caption} />}
      {section.cards && <CardsList cards={section.cards} />}
    </section>
  )
}

/* ─── Main CasePage ─────────────────────────────────────────── */

export default function CasePage({ data }) {
  return (
    <div className="case-page">
      <main>
        <div className="container">

          {/* ① Case header — NOT in narrow, full container width */}
          <header className="case-header">
            <div className="case-meta">
              {data.tags.map(t => <span key={t} className="case-tag">{t}</span>)}
            </div>
            <h1 className="case-title">{data.title}</h1>
            <p className="case-hook">{data.hook}</p>
          </header>

          {/* ② Overview bar — full container width */}
          <div className="overview-bar">
            {data.overview.map((item, i) => (
              <div key={i} className="overview-item">
                <span className="overview-label">{item.label}</span>
                <span className="overview-value">{item.value}</span>
              </div>
            ))}
          </div>

          {/* ③ Cover image — full width */}
          <div className="case-cover">
            <Placeholder aspect="21/9" label={`${data.title} · Cover`} />
          </div>

          {/* ④ TL;DR — in narrow */}
          <div className="narrow">
            <div className="case-tldr">
              <p className="tldr-label">TL;DR</p>
              <p className="tldr-body">{data.tldr}</p>
            </div>
          </div>

          {/* ⑤ Sections */}
          {data.sections.map(section => (
            <CaseSection key={section.id} section={section} />
          ))}

          {/* ⑦ Bottom navigation */}
          <CaseNav prevCase={data.prevCase} nextCase={data.nextCase} />

        </div>
      </main>
      <Footer />
    </div>
  )
}
