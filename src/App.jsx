import { useCallback, useEffect, useState } from 'react'
import Preloader from './components/Preloader.jsx'
import Embers from './components/Embers.jsx'
import Stars from './components/Stars.jsx'
import Projects from './components/Projects.jsx'
import HeroCut from './components/HeroCut.jsx'
import SkillsFx from './components/SkillsFx.jsx'
import Dashboard from './components/Dashboard.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import Admin from './components/Admin.jsx'
import { useReveal, Counter } from './components/hooks.jsx'
import { profile, stats, about, services, skills, toolkit } from './data.js'

const NAV = ['Projects', 'About', 'Services', 'Skills', 'Dashboard', 'Contact']
const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(' ')

function Logo() {
  return (
    <a href="#home" className="logo">
      <span className="red">{fullName.charAt(0)}</span>
      {fullName.slice(1)}
    </a>
  )
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', on, { passive: true })
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('hashchange', close)
      window.removeEventListener('keydown', esc)
    }
  }, [])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
  }, [open])
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <Logo />
      <nav id="site-menu" className="nav-links">
        {NAV.map((n, i) => (
          <a key={n} href={`#${n.toLowerCase()}`} style={{ '--n': i }} onClick={() => setOpen(false)}>{n}</a>
        ))}
        <a href="#contact" className="talk-btn in-menu" style={{ '--n': NAV.length }} onClick={() => setOpen(false)}>Let's Talk</a>
      </nav>
      <a href="#contact" className="talk-btn">Let's Talk</a>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
    </header>
  )
}

function Heading({ eyebrow, title }) {
  return (
    <div className="heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}<span className="red">.</span></h2>
      <span className="underline" />
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <HeroCut photo={profile.photo} alt={fullName}>
        <div className="hero-copy">
          <p className="eyebrow">{profile.eyebrow}</p>
          <h1>{fullName}</h1>
          <p className="roles">{profile.roles}</p>
          <p className="tagline">{profile.tagline}</p>
          <div className="hero-ctas">
            <a href="#projects" className="pill-btn">View My Projects <span>→</span></a>
            <a href="#contact" className="text-btn">Get In Touch</a>
          </div>
        </div>
        <a href="#glance" className="scroll-cue" aria-label="Scroll down"><span /></a>
      </HeroCut>
    </section>
  )
}

function Glance() {
  return (
    <section id="glance" className="glance">
      <p className="eyebrow center reveal">At A Glance</p>
      <h2 className="glance-title reveal">NUMBERS THAT <span className="red">SPEAK</span></h2>
      <div className="glance-grid">
        {stats.map((s, i) => (
          <div key={s.label} className="g-card reveal" style={{ '--d': `${i * 0.14}s` }}>
            <span className="g-border" aria-hidden="true" />
            <span className="g-icon" aria-hidden="true">{s.icon}</span>
            <b className="g-num"><Counter to={s.value} suffix={s.suffix} duration={1800} /></b>
            <i className="g-line" aria-hidden="true" />
            <p className="g-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Works() {
  return (
    <section id="projects" className="section">
      <Heading eyebrow="Featured Projects" title="PROJECTS" />
      <div className="center reveal">
        <a href="#contact" className="ask-pill"><i /> Ask For Source Code &amp; Demo <span>↗</span></a>
      </div>
      <Projects />
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="about-grid">
        <div className="reveal">
          <p className="eyebrow">The Story Behind The Growth</p>
          <h2 className="about-title">ABOUT<br />{profile.firstName}<span className="red">.</span></h2>
          <span className="underline left" />
          <div className="glass about-card">
            <p>{about.text}</p>
            <p className="eyebrow small">{about.chipsTitle}</p>
            <div className="chips">
              {about.chips.map((c) => <span key={c} className="chip">{c}</span>)}
            </div>
          </div>
        </div>
        <div className="diamond-wrap reveal">
          <div className="diamond-stage">
            <span className="d-ring d-ring-1" aria-hidden="true" />
            <span className="d-ring d-ring-2" aria-hidden="true" />
            <span className="d-ring d-ring-3" aria-hidden="true" />
            <div className="diamond">
              <div className="diamond-photo">
                <img src={profile.cardPhoto} alt={`${fullName} portrait`} loading="lazy" decoding="async" width="768" height="1344" />
              </div>
              <span className="diamond-shine" aria-hidden="true" />
            </div>
            {[0, 1, 2, 3].map((i) => <i key={i} className={`d-spark d-spark-${i}`} aria-hidden="true" />)}
          </div>
          <div className="hang-name">{fullName}</div>
          <div className="hang-role">{profile.roles.split('/')[0]}</div>
          <p className="hang-cap">{profile.cardCaption}</p>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <Heading eyebrow="What I Offer" title="SERVICES" />
      <div className="svc-list">
        {services.map((s, i) => (
          <a href="#contact" key={s.title} className="svc glass reveal">
            <span className="svc-no">0{i + 1}</span>
            <div className="svc-body">
              <h4>{s.title} {s.tag && <em>{s.tag}</em>}</h4>
              <p>{s.desc}</p>
            </div>
            <div className="svc-side">
              <small>Starting</small>
              <span className="quote-pill">Custom quote</span>
            </div>
            <span className="svc-arrow">→</span>
          </a>
        ))}
      </div>
      <p className="note reveal">Pricing depends on your project, platforms and timeline. Message me for a free quote.</p>
    </section>
  )
}

function Skills() {
  const rows = [toolkit, [...toolkit].reverse()]
  return (
    <section id="skills" className="section">
      <Heading eyebrow="Expertise & Tools" title="DEV SKILLS" />
      <SkillsFx skills={skills} />

      <div style={{ marginTop: 110 }}>
        <Heading eyebrow="Daily Drivers" title="MY TOOLKIT" />
      </div>
      {rows.map((row, r) => (
        <div key={r} className="marquee">
          <div className={`marquee-track ${r ? 'rev' : ''}`}>
            {[...row, ...row, ...row, ...row].map(([t, c], i) => (
              <span key={i} className="tool">
                <i style={{ background: c }}>{t.charAt(0)}</i>{t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', msg: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [err, setErr] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  // no backend on static hosting (e.g. Vercel) → open the visitor's email app with the message filled in
  const viaEmail = () => {
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.msg}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }
  const send = async (e) => {
    e.preventDefault()
    if (form.website) return // bot
    setStatus('sending'); setErr('')
    let res
    try {
      res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.msg, website: form.website }),
      })
    } catch {
      return viaEmail() // network / no server
    }
    const isJson = (res.headers.get('content-type') || '').includes('application/json')
    if (!isJson || [404, 405, 501].includes(res.status)) return viaEmail() // backend not deployed here
    const data = await res.json().catch(() => ({}))
    if (!res.ok) { setErr(data.error || 'Could not send. Please try again.'); setStatus('error'); return }
    setStatus('sent')
    setForm({ name: '', email: '', msg: '', website: '' })
  }
  const digits = (p) => p.replace(/[^\d+]/g, '')
  return (
    <section id="contact" className="section">
      <Heading eyebrow="Get In Touch" title="CONTACT" />
      <div className="contact-wrap">
        <a href={`tel:${digits(profile.phone)}`} className="c-row glass reveal">
          <i className="c-ic">☎</i>
          <div><small>Call {profile.firstName}</small><b>{profile.phone}</b></div>
        </a>
        {profile.phone2 && (
          <a href={`tel:${digits(profile.phone2)}`} className="c-row glass reveal">
            <i className="c-ic">☎</i>
            <div><small>Alternate Number</small><b>{profile.phone2}</b></div>
          </a>
        )}
        <a href={`https://wa.me/${digits(profile.whatsapp).replace('+', '')}`} target="_blank" rel="noreferrer" className="c-row glass reveal">
          <i className="c-ic wa">✆</i>
          <div><small>WhatsApp</small><b>{profile.whatsapp}</b></div>
        </a>
        <a href={`mailto:${profile.email}`} className="c-row glass reveal">
          <i className="c-ic">✉</i>
          <div><small>Email</small><b>{profile.email}</b></div>
        </a>
        <form className="c-form glass reveal" onSubmit={send} noValidate={false}>
          <div className="two">
            <label>Your Name<input value={form.name} onChange={set('name')} placeholder="Your Name" required /></label>
            <label>Your Email<input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required /></label>
          </div>
          <label>Message &amp; Project Goals
            <textarea rows="5" value={form.msg} onChange={set('msg')} placeholder="Tell me about your business, your goals and your budget..." required />
          </label>
          {/* honeypot: hidden from people, bots fill it and get ignored */}
          <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
          <button type="submit" className="send-btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && <p className="form-msg ok" role="status">✓ Thank you! Your message has been received. I'll reply soon.</p>}
          {status === 'error' && <p className="form-msg bad" role="alert">⚠ {err}</p>}
          {status === 'mailto' && <p className="form-msg ok" role="status">✉ Your email app has opened with the message ready — just press Send. You can also reach me on WhatsApp above.</p>}
        </form>
      </div>
    </section>
  )
}

// tiny hash router: #project/<slug> → project page, #admin → inbox, anything else → home
const readRoute = () => {
  const h = window.location.hash.slice(1)
  if (h.startsWith('project/')) return { page: 'project', id: h.slice(8) }
  if (h === 'admin') return { page: 'admin' }
  return { page: 'home', anchor: h }
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [route, setRoute] = useState(readRoute)
  const done = useCallback(() => setLoading(false), [])
  useReveal([loading, route.page])

  useEffect(() => {
    const on = () => setRoute((old) => {
      const r = readRoute()
      // coming back home from a sub-page → jump to the requested section once it has rendered
      if (r.page === 'home' && old.page !== 'home') {
        setTimeout(() => {
          const el = r.anchor && document.getElementById(r.anchor)
          el ? el.scrollIntoView() : window.scrollTo(0, 0)
        }, 60)
      }
      return r
    })
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    if (route.page === 'home') document.title = 'Lakshmi Narayan Ray — Java Full-Stack Developer & Software Tester | Portfolio'
  }, [route.page])

  if (route.page === 'admin') return <><div className="bg-glow" /><Admin /></>

  return (
    <>
      {loading && <Preloader onDone={done} />}
      <div className="bg-glow" />
      <Embers />
      <Stars />
      <Nav />
      {route.page === 'project' ? <ProjectPage id={route.id} /> : (
      <main>
        <Hero />
        <Glance />
        <Works />
        <About />
        <Services />
        <Skills />
        <Dashboard />
        <Contact />
      </main>
      )}
      <footer className="footer">
        <div>
          <Logo />
          <p>© 2026 {fullName}. {profile.roles.split('/')[0]}</p>
        </div>
        <nav>
          <a href="#home">Top</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </>
  )
}
