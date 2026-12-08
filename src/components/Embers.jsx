import { useEffect, useRef } from 'react'

// Soft red bokeh dots drifting slowly — fixed full-screen canvas
export default function Embers({ count = 60 }) {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, raf
    const resize = () => {
      w = c.width = window.innerWidth
      h = c.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const make = (fresh) => {
      const big = Math.random() < 0.18
      return {
        x: Math.random() * w,
        y: fresh ? Math.random() * h : h + 20,
        r: big ? Math.random() * 6 + 4 : Math.random() * 2.2 + 0.8,
        vy: Math.random() * 0.35 + 0.08,
        vx: (Math.random() - 0.5) * 0.2,
        a: big ? Math.random() * 0.25 + 0.1 : Math.random() * 0.6 + 0.3,
        t: Math.random() * Math.PI * 2,
        blur: big,
      }
    }
    const ps = Array.from({ length: count }, () => make(true))

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        p.t += 0.015
        p.y -= p.vy
        p.x += p.vx + Math.sin(p.t) * 0.15
        if (p.y < -20) ps[i] = make(false)
        const alpha = p.a * (0.75 + Math.sin(p.t * 2) * 0.25)
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (p.blur ? 2.2 : 3))
        g.addColorStop(0, `rgba(255,30,30,${alpha})`)
        g.addColorStop(p.blur ? 0.5 : 0.3, `rgba(220,10,20,${alpha * 0.6})`)
        g.addColorStop(1, 'rgba(200,0,0,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (p.blur ? 2.2 : 3), 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [count])

  return <canvas ref={ref} className="embers" aria-hidden="true" />
}
