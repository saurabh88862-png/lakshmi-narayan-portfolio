import { useEffect, useRef, useState } from 'react'
import { useInView } from './hooks.jsx'

// Animated "Dev Skills" cards:
//  • cards flip in from 3D one after another when the section scrolls into view
//  • circular ring fills up while the % counts up
//  • rotating neon border + scanning light, progress bar with shimmer
//  • 3D tilt toward the mouse
function SkillCard({ s, i, play }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)

  useEffect(() => {
    if (!play) return
    let raf
    const delay = 350 + i * 140
    const start = performance.now() + delay
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - start) / 1500))
      setV(Math.round(s.pct * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [play, s.pct, i])

  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--ry', '0deg')
    ref.current.style.setProperty('--rx', '0deg')
  }

  const C = 2 * Math.PI * 30
  return (
    <div className={`sfx-wrap ${play ? 'go' : ''}`} style={{ '--i': i }}>
      <article ref={ref} className="sfx" onMouseMove={onMove} onMouseLeave={onLeave}>
        <span className="sfx-border" aria-hidden="true" />
        <span className="sfx-scan" aria-hidden="true" />
        <div className="sfx-ring">
          <svg viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="30" className="sfx-track" />
            <circle cx="36" cy="36" r="30" className="sfx-fill" strokeDasharray={C} strokeDashoffset={C * (1 - v / 100)} />
          </svg>
          <b>{v}<small>%</small></b>
        </div>
        <div className="sfx-body">
          <div className="sfx-top">
            <h4>{s.name}</h4>
            <span className="lvl">{s.level}</span>
          </div>
          <small className="sfx-sub">{s.sub}</small>
          <div className="sfx-bar"><span style={{ width: `${v}%` }} /></div>
        </div>
      </article>
    </div>
  )
}

export default function SkillsFx({ skills }) {
  const [ref, seen] = useInView(0.2)
  return (
    <div ref={ref} className="sfx-grid">
      {skills.map((s, i) => <SkillCard key={s.name} s={s} i={i} play={seen} />)}
    </div>
  )
}
