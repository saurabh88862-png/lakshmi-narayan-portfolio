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

  const n = projects.length
  const radius = Math.max(360, Math.round(n * 46)) // bigger ring when there are more projects
  return (
    <div ref={ref}>
      {mode === 'ring' ? (
        <div className="ring-stage" aria-hidden="true">
          <div className="ring" style={{ transform: `rotateX(-12deg) rotateY(${spin}deg)` }}>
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
          <div className="p3d-grid">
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
