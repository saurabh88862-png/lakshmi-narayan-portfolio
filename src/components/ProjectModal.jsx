import { useCallback, useEffect, useRef, useState } from 'react'
import ProjectIcon from './ProjectIcon.jsx'
import { projects } from '../data.js'
import { slug } from '../details.js'

// Split a project's description into feature points
const features = (desc) => {
  const parts = desc.includes(' · ') ? desc.split(' · ') : desc.replace(/\.$/, '').split(/,\s*|\s+and\s+|\s+with\s+/)
  return parts.map((s) => s.trim().replace(/\.$/, '')).filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1))
}

// Full-screen 3D project viewer. `open` = { index, from: {x, y} } where from is the clicked card's centre.
export default function ProjectModal({ open, onClose }) {
  const [index, setIndex] = useState(open.index)
  const [closing, setClosing] = useState(false)
  const stageRef = useRef(null)
  const p = projects[index]
  const n = projects.length

  const close = useCallback(() => {
    setClosing(true)
    setTimeout(onClose, 520)
  }, [onClose])
  const go = useCallback((d) => setIndex((i) => (i + d + n) % n), [n])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [close, go])

  // mouse tilt of the 3D stage
  const onMove = (e) => {
    const el = stageRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 30}deg`)
    el.style.setProperty('--tx', `${(0.5 - (e.clientY - r.top) / r.height) * 22}deg`)
  }
  const onLeave = () => {
    stageRef.current?.style.setProperty('--ty', '0deg')
    stageRef.current?.style.setProperty('--tx', '0deg')
  }

  const ox = open.from ? open.from.x - window.innerWidth / 2 : 0
  const oy = open.from ? open.from.y - window.innerHeight / 2 : 0
  const feats = features(p.desc)

  return (
    <div className={`pm ${closing ? 'out' : ''}`} role="dialog" aria-modal="true" aria-label={p.title} onClick={close}>
      <div className="pm-burst" aria-hidden="true" />
      <div className="pm-box" style={{ '--ox': `${ox}px`, '--oy': `${oy}px` }} onClick={(e) => e.stopPropagation()}>
        <span className="pm-border" aria-hidden="true" />
        <button className="pm-close" onClick={close} aria-label="Close project">✕</button>

        <div key={index} className="pm-inner">
          {/* ---- 3D stage ---- */}
          <div className="pm-stage" ref={stageRef} onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className="pm-scene">
              <div className="pm-orbit pm-orbit-1" />
              <div className="pm-orbit pm-orbit-2" />
              <div className="pm-orbit pm-orbit-3" />
              <div className="pm-art">
                <div className="pm-art-back"><ProjectIcon type={p.icon} /></div>
                <div className="pm-art-main"><ProjectIcon type={p.icon} /></div>
              </div>
              <div className="pm-chips">
                {p.stack.map((s, i) => (
                  <span key={s} style={{ '--a': `${(360 / p.stack.length) * i}deg`, '--q': i }}><em><i>{s}</i></em></span>
                ))}
              </div>
              {[...Array(10)].map((_, i) => <b key={i} className="pm-spark" style={{ '--k': i }} />)}
            </div>
            <div className="pm-floor" />
            <span className="pm-no">{String(index + 1).padStart(2, '0')}<small>/{String(n).padStart(2, '0')}</small></span>
          </div>

          {/* ---- details ---- */}
          <div className="pm-info">
            <p className="eyebrow pm-eye">Project {String(index + 1).padStart(2, '0')}</p>
            <h3 className="pm-title">
              {p.title.split(' ').map((w, i) => <span key={i} style={{ '--w': i }}>{w}&nbsp;</span>)}
            </h3>
            <span className="pm-line" />
            <p className="pm-sub">Key features</p>
            <ul className="pm-feats">
              {feats.map((f, i) => <li key={f} style={{ '--f': i }}><i>✓</i>{f}</li>)}
            </ul>
            <p className="pm-sub">Tech stack</p>
            <div className="pm-stack">
              {p.stack.map((s, i) => <span key={s} style={{ '--s': i }}>{s}</span>)}
            </div>
            <div className="pm-actions">
              <a href={`#project/${slug(p.title)}`} className="pm-btn full">View full project details →</a>
              {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="pm-btn ghost">GitHub ↗</a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="pm-btn">Live Demo ↗</a>}
              {!p.github && !p.live && <a href="#contact" className="pm-btn" onClick={close}>Ask for source code &amp; demo ↗</a>}
            </div>
          </div>
        </div>

        <div className="pm-nav">
          <button onClick={() => go(-1)} aria-label="Previous project">←</button>
          <div className="pm-dots">
            {projects.map((q, i) => (
              <button key={q.title} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} aria-label={`Open ${q.title}`} />
            ))}
          </div>
          <button onClick={() => go(1)} aria-label="Next project">→</button>
        </div>
      </div>
    </div>
  )
}
