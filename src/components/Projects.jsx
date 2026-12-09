import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ProjectIcon from './ProjectIcon.jsx'
import ProjectModal from './ProjectModal.jsx'
import { useInView } from './hooks.jsx'
import { projects } from '../data.js'

// Card that tilts in 3D toward the mouse, with depth layers and a moving shine
function TiltCard({ p, index, onOpen }) {
  const open = (e) => {
    if (e.target.closest('a')) return
    const r = ref.current.getBoundingClientRect()
    onOpen({ index, from: { x: r.left + r.width / 2, y: r.top + r.height / 2 } })
  }
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--ry', `${(x - 0.5) * 22}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 18}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }
  return (
    <div className="p3d-wrap" style={{ '--i': index }}>
      <article ref={ref} className="p3d" onMouseMove={onMove} onMouseLeave={onLeave} onClick={open}
        tabIndex={0} role="button" aria-label={`Open project: ${p.title}`}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(e) } }}>
        <span className="p3d-shine" />
        <span className="p3d-open">⤢ Open 3D view</span>
        <span className="p3d-no">{String(index + 1).padStart(2, '0')}</span>
        <div className="p3d-art"><ProjectIcon type={p.icon} /></div>
        <h3 className="p3d-title">{p.title}</h3>
        <p className="p3d-desc">{p.desc}</p>
        <div className="p3d-stack">
          {p.stack.map((s) => <span key={s}>{s}</span>)}
        </div>
        {(p.github || p.live) && (
          <div className="p3d-links">
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="live">Live Demo ↗</a>}
          </div>
        )}
      </article>
    </div>
  )
}

export default function Projects() {
  const [ref, seen] = useInView(0.3)
  const [mode, setMode] = useState('ring')
  const [spin, setSpin] = useState(0)
  const [openP, setOpenP] = useState(null)

  // spin the 3D ring for a few seconds, then flip into the grid
  useEffect(() => {
    if (!seen || mode !== 'ring') return
    const start = performance.now()
    let raf
    const loop = (t) => {
      setSpin((t - start) * 0.06)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const done = setTimeout(() => setMode('grid'), 3000)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(done)
    }
  }, [seen, mode])

  // phones / tablets have no mouse: cards tilt in 3D as they scroll through the screen
  const gridRef = useRef(null)
  useEffect(() => {
    if (mode !== 'grid' || !window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      gridRef.current?.querySelectorAll('.p3d').forEach((c, i) => {
        const r = c.getBoundingClientRect()
        if (r.bottom < -50 || r.top > vh + 50) return
        const d = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2))) // -1 top … 1 bottom
        c.style.setProperty('--rx', `${(d * 16).toFixed(2)}deg`)
        c.style.setProperty('--ry', `${(d * (i % 2 ? -7 : 7)).toFixed(2)}deg`)
        c.style.setProperty('--my', `${50 - d * 40}%`)
        c.classList.toggle('lit', Math.abs(d) < 0.35)
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll) }
  }, [mode])

  const n = projects.length
  const small = typeof window !== 'undefined' && window.innerWidth <= 600
  const tab = typeof window !== 'undefined' && window.innerWidth <= 900
  // ring size fits the screen: cards sit edge-to-edge around the circle
  const cardW = small ? 120 : tab ? 170 : 240
  const radius = small ? Math.round((n * (cardW + 14)) / (2 * Math.PI)) : Math.max(360, Math.round(n * (tab ? 34 : 46)))
  return (
    <div ref={ref}>
      {mode === 'ring' ? (
        <div className="ring-stage" aria-hidden="true">
          <div className="ring" style={{ transform: `${small ? `translateZ(-${Math.round(radius * 0.9)}px) ` : ''}rotateX(-12deg) rotateY(${spin}deg)` }}>
            {projects.map((p, i) => (
              <div key={p.title} className="ring-card" style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)` }}>
                <ProjectIcon type={p.icon} />
                <span>{p.title}</span>
              </div>
            ))}
          </div>
          <div className="ring-floor" />
        </div>
      ) : (
        <>
          <div className="p3d-grid" ref={gridRef}>
            {projects.map((p, i) => <TiltCard key={p.title} p={p} index={i} onOpen={setOpenP} />)}
          </div>
          <div className="center">
            <button className="text-btn small" onClick={() => { setSpin(0); setMode('ring') }}>↻ Spin in 3D again</button>
          </div>
        </>
      )}
      {openP && createPortal(<ProjectModal open={openP} onClose={() => setOpenP(null)} />, document.body)}
    </div>
  )
}
