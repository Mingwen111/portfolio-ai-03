import Placeholder from '../../components/Placeholder'
import CaseNav from '../../components/CaseNav'
import Footer from '../../components/Footer'
import './CasePage.css'

/* ─── Narrow text components (stay in 720px column) ─────────── */

function SectionBody({ body, statement }) {
  if (!body) return null
  // Single-statement highlight (e.g. HMW): emphatic serif treatment
  if (statement && body.length === 1) {
    return <p className="case-statement">{body[0]}</p>
  }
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

// Horizontal pipeline: steps as chips connected by arrows
function FlowList({ flows }) {
  if (!flows) return null
  return (
    <div className="fw-block flow-list">
      {flows.map((f, i) => (
        <div key={i} className="flow-pipeline">
          {f.name && <span className="flow-name">{f.name}</span>}
          <ol className="pipeline">
            {f.steps.map((step, j) => <li key={j} className="pipeline-step">{step}</li>)}
          </ol>
        </div>
      ))}
    </div>
  )
}

// Two labeled panels side by side — before/after or in-scope/out-of-scope
function DualPanel({ dual }) {
  if (!dual) return null
  const Col = ({ side }) => (
    <div className={`dual-col tone-${side.tone || 'neutral'}`}>
      <span className="dual-label">{side.label}</span>
      <ul className="dual-list">
        {side.items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  )
  return (
    <div className={`fw-block dual-panel ${dual.arrow ? 'has-arrow' : ''}`}>
      <Col side={dual.left} />
      {dual.arrow && <div className="dual-arrow" aria-hidden="true">→</div>}
      <Col side={dual.right} />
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

// Colorize capability-matrix marks so the table reads as a visualization
function Cell({ value }) {
  if (value === '✓') return <span className="cell-yes" aria-label="支持">✓</span>
  if (value === '✗') return <span className="cell-no" aria-label="不支持">✗</span>
  return value
}

// Labeled info groups from the portfolio deck (e.g. "Core Advantages", "设计目标")
function InfoGroups({ groups }) {
  if (!groups) return null
  return (
    <div className="fw-block info-groups">
      {groups.map((g, i) => (
        <div key={i} className="info-group">
          <span className="info-group-label">{g.label}</span>
          <ul className="info-group-list">
            {g.items.map((it, j) => <li key={j}>{it}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

function SwatchList({ swatches }) {
  if (!swatches) return null
  return (
    <div className="fw-block swatch-row">
      {swatches.map((s, i) => (
        <div key={i} className="swatch-item">
          <div className="swatch-chip" style={{ background: s.hex }} />
          <div className="swatch-meta">
            <span className="swatch-label">{s.label}</span>
            <span className="swatch-hex">{s.hex}</span>
            <span className="swatch-note">{s.note}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function TableBlock({ headers, rows, caption }) {
  if (!headers) return null
  return (
    <div className="fw-block table-wrap">
      <table className="case-table case-matrix">
        <thead>
          <tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={j === 0 ? 'row-head' : ''}><Cell value={cell} /></td>
              ))}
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
      <table className="case-table case-compare">
        <thead>
          <tr>{comparison.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {comparison.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={j === 0 ? 'row-head' : ''}>{cell}</td>
              ))}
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
          {c.subtitle && <p className="why-card-sub">{c.subtitle}</p>}
          <p className="why-card-desc">{c.desc}</p>
          {c.target && <p className="why-card-target">{c.target}</p>}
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
  // Split "03 — 标题" into a big number element + clean title for stronger separation
  const m = section.heading.match(/^(\d+)\s*—\s*(.+)$/)
  const num = m ? m[1] : null
  const title = m ? m[2] : section.heading

  return (
    <section className={`case-section ${isHighlight ? 'case-section--highlight' : ''}`}>

      {/* ── Section head: big number + eyebrow + centered title ── */}
      <div className="section-head">
        {num && <span className="section-num">{num}</span>}
        {section.eyebrow && <span className="section-eyebrow">{section.eyebrow}</span>}
        <h2 className="case-section-heading">{title}</h2>
        {section.subheading && <p className="section-subheading">{section.subheading}</p>}
      </div>

      {/* ── Narrow text column (centered) ── */}
      <div className="narrow">
        {section.type === 'research' && section.method && (
          <p className="case-method">{section.method}</p>
        )}

        {/* Stats lead the section (data first, commentary after) */}
        <StatsList stats={section.stats} />
        <SectionBody body={section.body} statement={isHighlight} />
        <QuoteBlock quotes={section.quotes} />
        <PainPoints painPoints={section.painPoints} />
        <RetainedList retained={section.retained} />
        <ScreensList screens={section.screens} />
        <DecisionList decisions={section.decisions} />
        <FindingsList findings={section.findings} />
        <PriorityList priority={section.priority} />
        <ProblemsList problems={section.problems} />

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
      {section.swatches && <SwatchList swatches={section.swatches} />}
      {section.journeys && <JourneyMaps journeys={section.journeys} />}
      {section.comparison && <ComparisonTable comparison={section.comparison} />}
      {section.strategies && <StrategyTable strategies={section.strategies} />}
      {section.competitors && (
        <CompetitorsList competitors={section.competitors} insight={section.insight} />
      )}
      {section.flows && <FlowList flows={section.flows} />}
      {section.dual && <DualPanel dual={section.dual} />}
      {section.steps && <StepsList steps={section.steps} caption={section.caption} />}
      {section.cards && <CardsList cards={section.cards} />}
      {section.infoGroups && <InfoGroups groups={section.infoGroups} />}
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
          {data.tldr && (
            <div className="narrow">
              <div className="case-tldr">
                <p className="tldr-label">Overview</p>
                <p className="tldr-body">{data.tldr}</p>
              </div>
            </div>
          )}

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
