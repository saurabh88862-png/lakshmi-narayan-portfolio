import { useEffect, useRef } from 'react'
import ProjectIcon from './ProjectIcon.jsx'
import { useReveal } from './hooks.jsx'
import { projects } from '../data.js'
import { details, slug } from '../details.js'

/* ---------- architecture layers derived from the tech stack ---------- */
const LAYERS = [
  { name: 'Client / UI', match: ['React', 'HTML5', 'CSS3', 'JavaScript', 'JSP'], fallback: 'Web Browser' },
  { name: 'API & Security', match: ['REST API', 'Spring Security', 'JWT', 'Servlets', 'WebSocket'], fallback: 'HTTP / REST' },
  { name: 'Business Logic', match: ['Java', 'Spring Boot', 'Advanced Java', 'Hibernate', 'OOPs', 'JDBC'], fallback: 'Java Services' },
  { name: 'Database', match: ['PostgreSQL', 'SQL'], fallback: 'SQL Database' },
  { name: 'Testing & QA', match: ['Postman', 'API Testing', 'Software Testing', 'Testing'], fallback: 'Manual + API Testing' },
]
const layersFor = (stack) => LAYERS.map((l) => {
  const hit = stack.filter((s) => l.match.includes(s))
  return { name: l.name, items: hit.length ? hit : [l.fallback] }
})

/* ---------- fake app screenshot (pure HTML/CSS, no images) ---------- */
function AppMock({ p, d, variant }) {
  const mods = d.modules.map((m) => m.name)
  const title = d.screens[variant] || p.title
  return (
    <div className={`mock mock-v${variant}`}>
      <div className="mock-top">
        <i /><i /><i />
        <span className="mock-url">{slug(p.title)}.app / {slug(title)}</span>
      </div>
      <div className="mock-body">
        <aside className="mock-side">
          <b className="mock-brand"><ProjectIcon type={p.icon} /></b>
          {['Dashboard', ...mods].slice(0, 7).map((m, i) => (
            <span key={m} className={i === 0 ? 'on' : ''}>{m}</span>
          ))}
        </aside>
        <div className="mock-main">
          <div className="mock-head"><strong>{title}</strong><em /></div>
          {variant !== 1 && (
            <div className="mock-kpis">
              {mods.slice(0, 4).map((m, i) => (
                <div key={m} className="mock-kpi" style={{ '--k': i }}>
                  <small>{m}</small>
                  <b>{[128, 342, 56, 97][i]}</b>
                  <span className="mock-kbar" />
                </div>
              ))}
            </div>
          )}
          {variant === 0 && (
            <div className="mock-row">
              <svg className="mock-area" viewBox="0 0 300 110" preserveAspectRatio="none">
                <defs><linearGradient id={`mg${slug(p.title)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff2a1f" stopOpacity=".5" /><stop offset="1" stopColor="#ff2a1f" stopOpacity="0" /></linearGradient></defs>
                <path d="M0,90 C30,80 50,60 80,64 S130,40 160,46 S220,20 250,26 S290,12 300,10 L300,110 L0,110 Z" fill={`url(#mg${slug(p.title)})`} />
                <path className="mock-line" pathLength="1" d="M0,90 C30,80 50,60 80,64 S130,40 160,46 S220,20 250,26 S290,12 300,10" />
              </svg>
              <div className="mock-donut"><span /></div>
            </div>
          )}
          {variant === 1 && (
            <div className="mock-table">
              <div className="mock-tr th"><span>Item</span><span>Module</span><span>Status</span></div>
              {mods.concat(mods).slice(0, 6).map((m, i) => (
                <div key={i} className="mock-tr" style={{ '--k': i }}>
                  <span>#{1040 + i * 7}</span><span>{m}</span>
                  <span className={`pill ${['ok', 'wait', 'ok', 'bad', 'ok', 'wait'][i]}`}>{['Done', 'Pending', 'Done', 'Failed', 'Done', 'Pending'][i]}</span>
                </div>
              ))}
            </div>
          )}
          {variant === 2 && (
            <div className="mock-bars">
              {[62, 84, 48, 92, 70, 55, 88, 76, 64, 95, 58, 80].map((h, i) => (
                <span key={i} style={{ '--h': `${h}%`, '--k': i }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProjectPage({ id }) {
  const idx = Math.max(0, projects.findIndex((q) => slug(q.title) === id))
  const p = projects[idx]
  const d = details[p.title] || {}
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const heroRef = useRef(null)
  useReveal([id])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${p.title} — Project | Lakshmi Narayan Ray`
  }, [id, p.title])

  // mouse parallax on the hero 3D screens
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const move = (e) => {
      el.style.setProperty('--px', `${(e.clientX / window.innerWidth - 0.5) * 2}`)
      el.style.setProperty('--py', `${(e.clientY / window.innerHeight - 0.5) * 2}`)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [id])

  const layers = layersFor(p.stack)
  const no = String(idx + 1).padStart(2, '0')

  return (
    <main className="pp" key={id}>
      {/* ---------- HERO ---------- */}
      <section className="pp-hero" ref={heroRef}>
        <div className="pp-hero-copy">
          <a href="#projects" className="pp-back">← Back to projects</a>
          <p className="pp-crumb">Project {no} / {String(projects.length).padStart(2, '0')} · {d.category}</p>
          <h1 className="pp-title">
            <span className="pp-title-pre">Project:</span>{' '}
            {p.title.split(' ').map((w, i) => <span key={i} className="pp-w" style={{ '--w': i }}>{w}</span>)}
          </h1>
          <div className="pp-badges">
            {d.level && <span className="b-green">{d.level}</span>}
            {d.type && <span className="b-blue">{d.type}</span>}
          </div>
          <p className="pp-tagline">{d.tagline}</p>
          <div className="pp-stack">{p.stack.map((s, i) => <span key={s} style={{ '--s': i }}>{s}</span>)}</div>
          <div className="pp-cta">
            {p.live && <a className="pm-btn" href={p.live} target="_blank" rel="noreferrer">Live Demo ↗</a>}
            {p.github && <a className="pm-btn ghost" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            <a className="pm-btn" href="#contact">Ask for source code &amp; demo ↗</a>
          </div>
        </div>
        <div className="pp-hero-3d" aria-label={`${p.title} screens`}>
          <div className="pp-screens">
            <div className="pp-screen s-main"><AppMock p={p} d={d} variant={0} /></div>
            <div className="pp-screen s-right"><AppMock p={p} d={d} variant={2} /></div>
            <div className="pp-screen s-left"><AppMock p={p} d={d} variant={1} /></div>
          </div>
          <div className="pp-glow" />
        </div>
      </section>

      {/* ---------- QUICK FACTS ---------- */}
      <section className="pp-facts reveal">
        {[
          ['Category', d.category],
          ['My role', d.role],
          ['Modules', `${d.modules?.length || 0} modules`],
          ['Tech stack', `${p.stack.length} technologies`],
          ['Level', d.level],
        ].map(([k, v], i) => (
          <div key={k} className="pp-fact" style={{ '--i': i }}><small>{k}</small><b>{v}</b></div>
        ))}
      </section>

      {/* ---------- OVERVIEW / PROBLEM / SOLUTION ---------- */}
      <section className="pp-sec">
        <div className="pp-h reveal"><p className="eyebrow">01 · Overview</p><h2>WHAT IT IS<span className="red">.</span></h2></div>
        <p className="pp-lead reveal">{d.overview}</p>
        <div className="pp-ps">
          <div className="pp-card prob reveal"><span className="pp-ic">!</span><h3>The Problem</h3><p>{d.problem}</p></div>
          <div className="pp-arrow reveal" aria-hidden="true">➜</div>
          <div className="pp-card sol reveal"><span className="pp-ic">✓</span><h3>The Solution</h3><p>{d.solution}</p></div>
        </div>
      </section>

      {/* ---------- MODULES ---------- */}
      <section className="pp-sec">
        <div className="pp-h reveal"><p className="eyebrow">02 · Features</p><h2>KEY MODULES<span className="red">.</span></h2></div>
        <div className="pp-mods">
          {d.modules?.map((m, i) => (
            <div key={m.name} className="pp-mod reveal" style={{ '--i': i }}>
              <span className="pp-mod-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{m.name}</h3>
              <ul>{m.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- SCREENS ---------- */}
      <section className="pp-sec">
        <div className="pp-h reveal"><p className="eyebrow">03 · Screens</p><h2>INSIDE THE APP<span className="red">.</span></h2></div>
        <div className="pp-gallery">
          {[0, 1, 2].map((v) => (
            <figure key={v} className="pp-shot reveal" style={{ '--i': v }}>
              <AppMock p={p} d={d} variant={v} />
              <figcaption>{d.screens?.[v]}</figcaption>
            </figure>
          ))}
        </div>
        <p className="pp-note reveal">UI previews of the main screens.</p>
      </section>

      {/* ---------- ARCHITECTURE ---------- */}
      <section className="pp-sec">
        <div className="pp-h reveal"><p className="eyebrow">04 · Architecture</p><h2>HOW IT'S BUILT<span className="red">.</span></h2></div>
        <div className="pp-arch">
          {layers.map((l, i) => (
            <div key={l.name} className="pp-layer reveal" style={{ '--i': i }}>
              <small>Layer {i + 1}</small>
              <h3>{l.name}</h3>
              <div>{l.items.map((t) => <span key={t}>{t}</span>)}</div>
              {i < layers.length - 1 && <i className="pp-flow" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- WORKFLOW ---------- */}
      <section className="pp-sec">
        <div className="pp-h reveal"><p className="eyebrow">05 · Workflow</p><h2>HOW IT WORKS<span className="red">.</span></h2></div>
        <ol className="pp-steps">
          {d.workflow?.map((s, i) => (
            <li key={s} className="reveal" style={{ '--i': i }}><b>{i + 1}</b><p>{s}</p></li>
          ))}
        </ol>
      </section>

      {/* ---------- TESTING + OUTCOMES ---------- */}
      <section className="pp-sec pp-two">
        <div className="pp-card reveal">
          <p className="eyebrow">06 · Testing &amp; Quality</p>
          <h3 className="pp-h3">How I tested it</h3>
          <ul className="pp-checks">{d.testing?.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="pp-card reveal">
          <p className="eyebrow">07 · Outcome</p>
          <h3 className="pp-h3">What it delivers</h3>
          <ul className="pp-checks star">{d.outcomes?.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {/* ---------- NEXT / PREV ---------- */}
      <section className="pp-sec pp-nextprev">
        <a href={`#project/${slug(prev.title)}`} className="pp-np reveal">
          <small>← Previous project</small><b>{prev.title}</b>
        </a>
        <a href={`#project/${slug(next.title)}`} className="pp-np right reveal">
          <small>Next project →</small><b>{next.title}</b>
        </a>
      </section>
      <div className="center pp-end reveal">
        <a href="#contact" className="pm-btn">Let's discuss this project ↗</a>
      </div>
    </main>
  )
}
