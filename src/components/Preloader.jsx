import { useEffect, useState } from 'react'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // time-based so it always finishes in ~2.2s, even if the tab is throttled
    const start = performance.now()
    const total = 2200
    const id = setInterval(() => {
      const k = Math.min(1, (performance.now() - start) / total)
      const v = Math.round(100 * (1 - Math.pow(1 - k, 2)))
      setN(v)
      if (k >= 1) {
        clearInterval(id)
        setTimeout(() => setLeaving(true), 300)
        setTimeout(onDone, 1100)
      }
    }, 40)
    return () => clearInterval(id)
  }, [onDone])

  const words = ['EVERY', 'CLICK', 'DRIVES', 'REAL']
  return (
    <div className={`preloader ${leaving ? 'leave' : ''}`}>
      <div className="pre-count">
        {n}
        <sup>%</sup>
      </div>
      <div className="pre-line">
        {words.map((w, i) => (
          <span key={w} style={{ animationDelay: `${i * 0.18}s` }}>{w}</span>
        ))}
        <span className="red" style={{ animationDelay: '0.75s' }}>GROWTH</span>
      </div>
    </div>
  )
}
