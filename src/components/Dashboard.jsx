import { useMemo, useState } from 'react'
import { useInView } from './hooks.jsx'
import { skills, projects, growth, areas, services } from '../data.js'

/* ---------- small helpers ---------- */
const avg = (a) => Math.round(a.reduce((s, x) => s + x, 0) / a.length)

function Panel({ title, sub, children, className = '' }) {
  return (
    <div className={`db-panel reveal ${className}`}>
      <span className="db-panel-glow" aria-hidden="true" />
      <header className="db-head">
        <h3>{title}</h3>
        {sub && <p>{sub}</p>}
      </header>
      {children}
    </div>
  )
}

function Tip({ tip }) {
  if (!tip) return null
  return (
    <div className="db-tip" style={{ left: tip.x, top: tip.y }} role="status">
      <small>{tip.k}</small>
      <b>{tip.v}</b>
    </div>
  )
}

/* ---------- KPI tiles ---------- */
function Kpis({ go, techCount }) {
  const items = [
    { k: 'Avg. proficiency', v: `${avg(skills.map((s) => s.pct))}%` },
    { k: 'Top skill', v: [...skills].sort((a, b) => b.pct - a.pct)[0].name.split(' ')[0] },
    { k: 'Tech used in projects', v: techCount },
    { k: 'Services offered', v: services.length },
  ]
  return (
    <div className={`db-kpis ${go ? 'go' : ''}`}>
      {items.map((it, i) => (
        <div key={it.k} className="db-kpi" style={{ '--i': i }}>
          <small>{it.k}</small>
          <b>{it.v}</b>
        </div>
      ))}
    </div>
  )
}

/* ---------- Area chart: learning growth ---------- */
function GrowthChart({ go }) {
  const W = 640, H = 260, P = { l: 40, r: 20, t: 20, b: 34 }
  const [hover, setHover] = useState(null)
  const x = (i) => P.l + (i * (W - P.l - P.r)) / (growth.length - 1)
  const y = (v) => P.t + (1 - v / 100) * (H - P.t - P.b)
  const pts = growth.map((d, i) => [x(i), y(d.v)])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${x(growth.length - 1)},${y(0)} L${x(0)},${y(0)} Z`
  const last = growth.length - 1

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const vx = ((e.clientX - r.left) / r.width) * W
    const i = Math.max(0, Math.min(last, Math.round(((vx - P.l) / (W - P.l - P.r)) * last)))
    setHover(i)
  }

  return (
    <div className="db-chart">
      <svg viewBox={`0 0 ${W} ${H}`} className={`db-svg ${go ? 'go' : ''}`} onMouseMove={move} onMouseLeave={() => setHover(null)}
        role="img" aria-label={`Skill score grew from ${growth[0].v} in ${growth[0].label} to ${growth[last].v} in ${growth[last].label}`}>
        <defs>
          <linearGradient id="dbArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff2a1f" stopOpacity=".45" />
            <stop offset="1" stopColor="#ff2a1f" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 25, 50, 75, 100].map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} className="db-grid" />
            <text x={P.l - 8} y={y(t) + 4} className="db-axis" textAnchor="end">{t}</text>
          </g>
        ))}
        {growth.map((d, i) => (
          <text key={d.label} x={x(i)} y={H - 10} className="db-axis" textAnchor="middle">{i % 2 === 0 || i === last ? d.label : ''}</text>
        ))}
        <path d={area} fill="url(#dbArea)" className="db-area" />
        <path d={line} className="db-line" pathLength="1" />
        {/* direct label on the latest point only */}
        <circle cx={pts[last][0]} cy={pts[last][1]} r="5" className="db-dot end" />
        <text x={pts[last][0] - 8} y={pts[last][1] - 12} className="db-val" textAnchor="end">{growth[last].v}</text>
        {hover !== null && (
          <g>
            <line x1={pts[hover][0]} x2={pts[hover][0]} y1={P.t} y2={y(0)} className="db-cross" />
            <circle cx={pts[hover][0]} cy={pts[hover][1]} r="6" className="db-dot" />
          </g>
        )}
        <rect x={P.l} y={P.t} width={W - P.l - P.r} height={H - P.t - P.b} fill="transparent" />
      </svg>
      {hover !== null && (
        <Tip tip={{ x: `${(pts[hover][0] / W) * 100}%`, y: `${(pts[hover][1] / H) * 100}%`, k: growth[hover].label, v: `Score ${growth[hover].v}` }} />
      )}
    </div>
  )
}

/* ---------- Horizontal bars: skill proficiency ---------- */
function SkillBars({ go }) {
  const [tip, setTip] = useState(null)
  const rows = [...skills].sort((a, b) => b.pct - a.pct)
  return (
    <div className="db-chart">
      <ul className={`db-hbars ${go ? 'go' : ''}`}>
        {rows.map((s, i) => (
          <li key={s.name} style={{ '--i': i }}
            onMouseEnter={(e) => {
              const r = e.currentTarget.getBoundingClientRect(), pr = e.currentTarget.parentElement.getBoundingClientRect()
              setTip({ x: `${((r.left - pr.left + (r.width * s.pct) / 100) / pr.width) * 100}%`, y: `${((r.bottom - pr.top - 8) / pr.height) * 100}%`, k: s.name, v: `${s.pct}% · ${s.level}` })
            }}
            onMouseLeave={() => setTip(null)}>
            <span className="db-hb-name">{s.name}</span>
            <span className="db-hb-track"><span className="db-hb-fill" style={{ '--w': `${s.pct}%` }} /></span>
            <span className="db-hb-val">{s.pct}</span>
          </li>
        ))}
      </ul>
      <Tip tip={tip} />
    </div>
  )
}

/* ---------- Columns: tech usage across projects ---------- */
function TechColumns({ go, usage }) {
  const [tip, setTip] = useState(null)
  const W = 640, H = 260, P = { l: 30, r: 10, t: 24, b: 52 }
  const max = Math.max(...usage.map((u) => u[1]))
  const top = Math.ceil(max / 2) * 2
  const bw = (W - P.l - P.r) / usage.length
  const y = (v) => P.t + (1 - v / top) * (H - P.t - P.b)
  return (
    <div className="db-chart">
      <svg viewBox={`0 0 ${W} ${H}`} className={`db-svg ${go ? 'go' : ''}`} role="img"
        aria-label={`Technologies used across ${projects.length} projects. Most used: ${usage[0][0]} in ${usage[0][1]} projects`}>
        {Array.from({ length: top / 2 + 1 }, (_, k) => k * 2).map((t) => (
          <g key={t}>
            <line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} className="db-grid" />
            <text x={P.l - 8} y={y(t) + 4} className="db-axis" textAnchor="end">{t}</text>
          </g>
        ))}
        {usage.map(([name, n], i) => {
          const w = Math.min(34, bw * 0.55), x = P.l + i * bw + (bw - w) / 2, h = y(0) - y(n)
          return (
            <g key={name} className="db-col-g" style={{ '--i': i }}
              onMouseEnter={() => setTip({ x: `${((x + w / 2) / W) * 100}%`, y: `${(y(n) / H) * 100}%`, k: name, v: `${n} of ${projects.length} projects` })}
              onMouseLeave={() => setTip(null)}>
              <rect x={P.l + i * bw} y={P.t} width={bw} height={y(0) - P.t} fill="transparent" />
              <path className="db-col" d={`M${x},${y(0)} V${y(n) + 4} q0,-4 4,-4 h${w - 8} q4,0 4,4 V${y(0)} Z`} style={{ '--h': `${h}px` }} />
              <text x={x + w / 2} y={H - 30} className="db-axis" textAnchor="end" transform={`rotate(-35 ${x + w / 2} ${H - 30})`}>{name}</text>
            </g>
          )
        })}
        <text x={P.l + bw / 2} y={y(usage[0][1]) - 8} className="db-val" textAnchor="middle">{usage[0][1]}</text>
      </svg>
      <Tip tip={tip} />
    </div>
  )
}

/* ---------- Radial gauges: skill areas ---------- */
function Gauges({ go }) {
  const data = areas.map((a) => ({ name: a.name, v: avg(skills.filter((s) => a.from.includes(s.name)).map((s) => s.pct)) }))
  const R = 46, C = 2 * Math.PI * R
  return (
    <div className={`db-gauges ${go ? 'go' : ''}`}>
      {data.map((d, i) => (
        <div key={d.name} className="db-gauge" style={{ '--i': i }} title={`${d.name}: ${d.v}%`}>
          <div className="db-gauge-ring">
            <svg viewBox="0 0 120 120" role="img" aria-label={`${d.name} ${d.v} percent`}>
              <circle cx="60" cy="60" r={R} className="db-g-track" />
              <circle cx="60" cy="60" r={R} className="db-g-fill" strokeDasharray={C} style={{ '--off': C * (1 - d.v / 100), '--c': C }} />
            </svg>
            <b>{d.v}<sup>%</sup></b>
          </div>
          <small>{d.name}</small>
        </div>
      ))}
    </div>
  )
}

/* ---------- Table view (accessibility / exact values) ---------- */
function Tables({ usage }) {
  return (
    <div className="db-tables">
      <table><caption>Skill proficiency</caption><thead><tr><th>Skill</th><th>Level</th><th>%</th></tr></thead>
        <tbody>{skills.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.level}</td><td>{s.pct}</td></tr>)}</tbody></table>
      <table><caption>Learning growth</caption><thead><tr><th>Quarter</th><th>Score</th></tr></thead>
        <tbody>{growth.map((g) => <tr key={g.label}><td>{g.label}</td><td>{g.v}</td></tr>)}</tbody></table>
      <table><caption>Tech used in projects</caption><thead><tr><th>Technology</th><th>Projects</th></tr></thead>
        <tbody>{usage.map(([n, c]) => <tr key={n}><td>{n}</td><td>{c}</td></tr>)}</tbody></table>
    </div>
  )
}

export default function Dashboard() {
  const [ref, go] = useInView(0.12)
  const [table, setTable] = useState(false)
  const usage = useMemo(() => {
    const m = new Map()
    projects.forEach((p) => p.stack.forEach((t) => m.set(t, (m.get(t) || 0) + 1)))
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10)
  }, [])
  const techCount = useMemo(() => new Set(projects.flatMap((p) => p.stack)).size, [])

  return (
    <section id="dashboard" className="section">
      <div className="heading reveal">
        <p className="eyebrow">Live Developer Analytics</p>
        <h2>DASHBOARD<span className="red">.</span></h2>
        <span className="underline" />
      </div>
      <div ref={ref} className="db">
        <div className="db-bar reveal">
          <span className="db-live"><i /> Live overview · {projects.length} projects · {skills.length} skills</span>
          <button type="button" className="db-toggle" onClick={() => setTable((t) => !t)} aria-pressed={table}>
            {table ? '◧ Show charts' : '▤ Show data table'}
          </button>
        </div>
        <Kpis go={go} techCount={techCount} />
        {table ? <Tables usage={usage} /> : (
          <div className="db-grid-wrap">
            <Panel title="Learning growth" sub="Overall skill score per quarter (0–100)" className="span2">
              <GrowthChart go={go} />
            </Panel>
            <Panel title="Skill areas" sub="Average proficiency by area">
              <Gauges go={go} />
            </Panel>
            <Panel title="Tech used in projects" sub={`Number of projects (out of ${projects.length}) using each technology`} className="span2">
              <TechColumns go={go} usage={usage} />
            </Panel>
            <Panel title="Skill proficiency" sub="Self-rated, % of mastery">
              <SkillBars go={go} />
            </Panel>
          </div>
        )}
      </div>
    </section>
  )
}
