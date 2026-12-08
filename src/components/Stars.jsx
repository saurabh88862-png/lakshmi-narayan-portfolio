import { useEffect, useRef } from 'react'

// Diamond-shaped sparkle stars over the whole site:
//  • ambient layer: stars drift, twinkle and spin in full 3D (flip + rotate)
//  • click layer: every click bursts spinning diamond stars + a rotating diamond shock-ring
const COLORS = ['#ffffff', '#ff2a1f', '#ff6a60', '#38bdf8', '#fbbf24']

// pre-render one glowing 4-point diamond star per colour (cheap to draw every frame)
function makeSprite(color) {
  const s = 64, c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  g.translate(s / 2, s / 2)
  g.shadowColor = color
  g.shadowBlur = 14
  g.fillStyle = color
  const r = 22, w = 5.5
  g.beginPath()
  g.moveTo(0, -r)
  g.quadraticCurveTo(w, -w, r, 0)
  g.quadraticCurveTo(w, w, 0, r)
  g.quadraticCurveTo(-w, w, -r, 0)
  g.quadraticCurveTo(-w, -w, 0, -r)
  g.fill()
  g.shadowBlur = 0
  g.fillStyle = '#fff'
  g.beginPath(); g.arc(0, 0, 2.6, 0, Math.PI * 2); g.fill()
  return c
}

export default function Stars() {
  const bgRef = useRef(null)
  const fxRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bg = bgRef.current.getContext('2d')
    const fx = fxRef.current.getContext('2d')
    const sprites = COLORS.map(makeSprite)
    let W = 0, H = 0, dpr = 1
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth; H = window.innerHeight
      for (const cv of [bgRef.current, fxRef.current]) {
        cv.width = W * dpr; cv.height = H * dpr
        cv.style.width = W + 'px'; cv.style.height = H + 'px'
      }
    }
    size()

    const rnd = (a, b) => a + Math.random() * (b - a)
    const count = Math.round(Math.min(60, (W * H) / 26000))
    const stars = Array.from({ length: count }, () => ({
      x: rnd(0, W), y: rnd(0, H), s: rnd(6, 20), vy: rnd(-0.12, -0.35), vx: rnd(-0.08, 0.08),
      rot: rnd(0, Math.PI * 2), vr: rnd(-0.02, 0.02), flip: rnd(0, Math.PI * 2), vf: rnd(0.01, 0.035),
      tw: rnd(0, Math.PI * 2), sp: sprites[Math.random() < 0.55 ? 0 : 1 + Math.floor(Math.random() * 4)],
    }))
    let bursts = [] // click particles
    let rings = []  // rotating diamond shock-rings

    const drawStar = (ctx, img, x, y, s, rot, flip, a) => {
      ctx.save()
      ctx.globalAlpha = a
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.scale(Math.max(0.08, Math.abs(Math.cos(flip))), 1) // full 3D flip around its axis
      ctx.drawImage(img, -s, -s, s * 2, s * 2)
      ctx.restore()
    }

    const onClick = (e) => {
      if (reduce) return
      const n = 26
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + rnd(-0.15, 0.15)
        const sp = rnd(4, 12)
        bursts.push({
          x: e.clientX, y: e.clientY, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, s: rnd(9, 20),
          rot: rnd(0, 6), vr: rnd(-0.35, 0.35), flip: rnd(0, 6), vf: rnd(0.15, 0.3), life: 1,
          img: sprites[i % sprites.length],
        })
      }
      rings.push({ x: e.clientX, y: e.clientY, r: 6, rot: 0, life: 1 })
      rings.push({ x: e.clientX, y: e.clientY, r: 2, rot: Math.PI / 4, life: 1, slow: true })
    }
    window.addEventListener('pointerdown', onClick, { passive: true })
    window.addEventListener('resize', size)

    let raf, t = 0
    const frame = () => {
      t++
      // ambient stars
      bg.setTransform(dpr, 0, 0, dpr, 0, 0)
      bg.clearRect(0, 0, W, H)
      for (const s of stars) {
        if (!reduce) {
          s.x += s.vx; s.y += s.vy; s.rot += s.vr; s.flip += s.vf; s.tw += 0.03
          if (s.y < -30) { s.y = H + 30; s.x = rnd(0, W) }
          if (s.x < -30) s.x = W + 30
          if (s.x > W + 30) s.x = -30
        }
        const a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(s.tw))
        drawStar(bg, s.sp, s.x, s.y, s.s, s.rot, s.flip, a)
      }

      // click bursts
      fx.setTransform(dpr, 0, 0, dpr, 0, 0)
      fx.clearRect(0, 0, W, H)
      bursts = bursts.filter((p) => p.life > 0)
      for (const p of bursts) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.955; p.vy = p.vy * 0.955 + 0.06
        p.rot += p.vr; p.flip += p.vf; p.life -= 0.016
        drawStar(fx, p.img, p.x, p.y, p.s * (0.6 + p.life * 0.6), p.rot, p.flip, Math.max(0, p.life))
      }
      rings = rings.filter((r) => r.life > 0)
      for (const r of rings) {
        r.r += r.slow ? 2.2 : 4.5; r.rot += r.slow ? -0.05 : 0.08; r.life -= r.slow ? 0.02 : 0.028
        fx.save()
        fx.translate(r.x, r.y); fx.rotate(r.rot)
        fx.globalAlpha = Math.max(0, r.life)
        fx.strokeStyle = r.slow ? '#38bdf8' : '#ff2a1f'
        fx.shadowColor = fx.strokeStyle; fx.shadowBlur = 12
        fx.lineWidth = 2
        fx.beginPath()
        fx.moveTo(0, -r.r); fx.lineTo(r.r, 0); fx.lineTo(0, r.r); fx.lineTo(-r.r, 0); fx.closePath()
        fx.stroke()
        fx.restore()
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointerdown', onClick)
      window.removeEventListener('resize', size)
    }
  }, [])

  return (
    <>
      <canvas ref={bgRef} className="stars-bg" aria-hidden="true" />
      <canvas ref={fxRef} className="stars-fx" aria-hidden="true" />
    </>
  )
}
