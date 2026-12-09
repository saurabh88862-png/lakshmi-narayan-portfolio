import { useEffect, useRef } from 'react'

// The photo is cut into 4 glass shards by a thick dark "X" frame.
// - On load the shards fly in from 3D space and a burst of glass splinters flies out.
// - On scroll each shard separates in 3D at its own speed/angle (like the reference video).
// - The whole frame tilts a little toward the mouse; shards sit at different depths.
//
// X junction (percent of the card): C = (62, 50). Bars go to the top at 44% / 82%
// and to the bottom at 50% / 74%.
const SHARDS = [
  { id: 'top', clip: 'polygon(40% 0, 86% 0, 62% 50%)', z: 50 },
  { id: 'left', clip: 'polygon(0 0, 40% 0, 62% 50%, 50% 100%, 0 100%)', z: 10 },
  { id: 'right', clip: 'polygon(86% 0, 100% 0, 100% 100%, 74% 100%, 62% 50%)', z: 25 },
  { id: 'bottom', clip: 'polygon(62% 50%, 74% 100%, 50% 100%)', z: 40 },
]

const SPLINTERS = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2 + Math.random() * 0.4
  const d = 140 + Math.random() * 260
  return {
    x: Math.cos(a) * d,
    y: Math.sin(a) * d * 0.7,
    r: Math.random() * 540 - 270,
    s: 6 + Math.random() * 16,
    delay: 0.9 + Math.random() * 0.25,
  }
})

export default function HeroCut({ photo, alt, children }) {
  const card = useRef(null)

  useEffect(() => {
    const el = card.current
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = el.offsetHeight || 1
        const p = Math.min(1, Math.max(0, window.scrollY / h))
        el.style.setProperty('--p', p.toFixed(4))
      })
    }
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
      const mx = (e.clientX - r.left) / r.width - 0.5
      const my = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--my', my.toFixed(3))
      el.style.setProperty('--mz', Math.min(1, Math.hypot(mx, my) * 1.6).toFixed(3))
    }
    const onLeave = () => {
      el.style.setProperty('--mx', 0)
      el.style.setProperty('--my', 0)
      el.style.setProperty('--mz', 0)
    }
    // cut animation plays only when the cursor comes onto the photo, or on click
    let timer = 0
    const play = (force) => {
      if (el.classList.contains('play') && !force) return
      el.classList.remove('play')
      void el.offsetWidth // restart CSS animations
      el.classList.add('play')
      clearTimeout(timer)
      timer = setTimeout(() => el.classList.remove('play'), 2300)
    }
    const onEnter = () => play(false)
    // also plays automatically: first right after the shards land, then every 6s
    const first = setTimeout(() => play(false), 2600)
    const auto = setInterval(() => play(false), 6000)
    // ---- phones / tablets: same 3D feel without a mouse ----
    // 1) gentle idle sway, 2) finger drag tilts the glass, 3) phone tilt (gyroscope) tilts it
    const touch = window.matchMedia('(hover: none)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let sway = 0, lastInput = 0, gyroOn = false
    const setTilt = (mx, my) => {
      el.style.setProperty('--mx', mx.toFixed(3))
      el.style.setProperty('--my', my.toFixed(3))
      el.style.setProperty('--mz', Math.min(1, Math.hypot(mx, my) * 1.6).toFixed(3))
    }
    const idle = (t) => {
      if (performance.now() - lastInput > 1800) setTilt(Math.sin(t / 1700) * 0.32, Math.cos(t / 2300) * 0.22)
      sway = requestAnimationFrame(idle)
    }
    const onTouch = (e) => {
      const p = e.touches[0]; if (!p) return
      const r = el.getBoundingClientRect()
      lastInput = performance.now()
      setTilt((p.clientX - r.left) / r.width - 0.5, (p.clientY - r.top) / r.height - 0.5)
    }
    const onGyro = (e) => {
      if (e.gamma == null) return
      gyroOn = true
      lastInput = performance.now()
      const mx = Math.max(-0.5, Math.min(0.5, e.gamma / 50))
      const my = Math.max(-0.5, Math.min(0.5, ((e.beta || 45) - 45) / 60))
      setTilt(mx, my)
    }
    if (touch && !calm) {
      sway = requestAnimationFrame(idle)
      el.addEventListener('touchmove', onTouch, { passive: true })
      window.addEventListener('deviceorientation', onGyro)
    }

    const onClick = (e) => {
      if (e.target.closest('a, button')) return
      play(true)
      // iPhone asks once before sharing the tilt sensor; only after a tap on the photo
      const D = window.DeviceOrientationEvent
      if (touch && !gyroOn && D && typeof D.requestPermission === 'function') D.requestPermission().catch(() => {})
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(sway)
      el.removeEventListener('touchmove', onTouch)
      window.removeEventListener('deviceorientation', onGyro)
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      clearTimeout(first)
      clearInterval(auto)
      window.removeEventListener('scroll', onScroll)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div ref={card} className="hcut">
      <div className="hcut-scene">
        {/* whole, uncut photo underneath so no seam lines show at rest */}
        <div className="hcut-base" aria-hidden="true">
          <div className="shard-bg" />
          <div className="shard-photo"><img src={photo} alt="" fetchpriority="high" decoding="async" /></div>
        </div>
        {SHARDS.map((s, i) => (
          <div key={s.id} className={`shard-in shard-in-${s.id}`} style={{ '--d': `${i * 0.14}s` }}>
            <div className={`shard-auto shard-auto-${s.id}`}>
              <div className={`shard shard-${s.id}`} style={{ clipPath: s.clip, '--z': `${s.z}px` }}>
                <div className="shard-bg" />
                <div className="shard-photo"><img src={photo} alt={i === 0 ? alt : ''} /></div>
                <div className="shard-glint" />
              </div>
            </div>
          </div>
        ))}

        {/* dark glass panel behind the text + the thick X frame, in front of the shards */}
        <svg className="hcut-frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="hcGlass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1d1c21" stopOpacity=".96" />
              <stop offset="1" stopColor="#060608" stopOpacity=".96" />
            </linearGradient>
            <filter id="hcGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.6" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <path d="M0 0 H33 L46 50 L33 100 H0 Z" fill="url(#hcGlass)" />
          <g fill="none" stroke="#ff2418" strokeWidth="2.4" vectorEffect="non-scaling-stroke" filter="url(#hcGlow)" className="hc-edge">
            <path d="M33 0 L46 50 L33 100" />
            <path d="M97 0 L90 50 L97 100" />
          </g>
          <rect x="0.15" y="0.3" width="99.7" height="99.4" rx="1.2" fill="none" stroke="rgba(255,70,60,.35)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="splinters" aria-hidden="true">
          {SPLINTERS.map((p, i) => (
            <i key={i} style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--r': `${p.r}deg`, '--s': `${p.s}px`, '--sd': `${p.delay}s` }} />
          ))}
        </div>
      </div>
      <div className="hcut-flash" aria-hidden="true" />
      {children}
    </div>
  )
}
