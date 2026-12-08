import { useEffect, useRef, useState } from 'react'

// Adds .in to elements with .reveal when they scroll into view
export function useReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Calls back once when the element first becomes visible
export function useInView(threshold = 0.3) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true)
        io.disconnect()
      }
    }, { threshold })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

// Counts from 0 to `to` once visible
export function Counter({ to, suffix = '', duration = 1400 }) {
  const [ref, seen] = useInView(0.5)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!seen) return
    let raf
    const start = performance.now()
    const step = (t) => {
      const k = Math.min(1, (t - start) / duration)
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])
  return (
    <span ref={ref}>
      {v}
      {suffix && <sup>{suffix}</sup>}
    </span>
  )
}
