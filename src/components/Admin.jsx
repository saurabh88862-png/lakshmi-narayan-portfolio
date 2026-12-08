import { useCallback, useEffect, useMemo, useState } from 'react'

// Private inbox for contact-form messages. Open http://localhost:5173/#admin
// The admin key lives in server/data/admin-key.txt (or the ADMIN_KEY env variable).
const KEY = 'pf-admin-key'

export default function Admin() {
  const [key, setKey] = useState(() => sessionStorage.getItem(KEY) || '')
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState([])
  const [stats, setStats] = useState(null)
  const [err, setErr] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState(null)

  const call = useCallback(async (url, opts = {}, k = key) => {
    const res = await fetch(url, { ...opts, headers: { 'Content-Type': 'application/json', 'x-admin-key': k, ...(opts.headers || {}) } })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed'), { code: res.status })
    return data
  }, [key])

  const load = useCallback(async (k = key) => {
    try {
      const [m, s] = await Promise.all([call('/api/messages', {}, k), call('/api/stats', {}, k)])
      setMsgs(m.messages); setStats(s); setErr('')
      return true
    } catch (e) {
      setErr(e.code === 401 ? 'Wrong admin key.' : 'Backend is not reachable. Is the server running?')
      if (e.code === 401) { sessionStorage.removeItem(KEY); setKey('') }
      return false
    }
  }, [call, key])

  useEffect(() => {
    document.title = 'Inbox — Admin'
    if (!key) return
    load()
    const t = setInterval(() => load(), 15000) // auto-refresh every 15s
    return () => clearInterval(t)
  }, [key, load])

  const login = async (e) => {
    e.preventDefault()
    const k = input.trim()
    if (await load(k)) { sessionStorage.setItem(KEY, k); setKey(k); setInput('') }
  }

  const markRead = async (m, read) => {
    await call(`/api/messages/${m.id}`, { method: 'PATCH', body: JSON.stringify({ read }) })
    load()
  }
  const remove = async (m) => {
    if (!window.confirm(`Delete the message from ${m.name}? This cannot be undone.`)) return
    await call(`/api/messages/${m.id}`, { method: 'DELETE' })
    load()
  }
  const toggle = (m) => {
    setOpenId(openId === m.id ? null : m.id)
    if (!m.is_read) markRead(m, true)
  }

  const shown = useMemo(() => msgs.filter((m) =>
    (filter === 'all' || (filter === 'unread' ? !m.is_read : m.is_read)) &&
    (!search || `${m.name} ${m.email} ${m.message}`.toLowerCase().includes(search.toLowerCase()))
  ), [msgs, filter, search])

  const exportCsv = () => {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`
    const rows = [['id', 'name', 'email', 'message', 'received', 'read'], ...msgs.map((m) => [m.id, m.name, m.email, m.message, m.created_at, m.is_read ? 'yes' : 'no'])]
    const url = URL.createObjectURL(new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv' }))
    Object.assign(document.createElement('a'), { href: url, download: 'portfolio-messages.csv' }).click()
    URL.revokeObjectURL(url)
  }

  const when = (s) => new Date(s.replace(' ', 'T') + 'Z').toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

  if (!key) {
    return (
      <main className="adm adm-login">
        <form className="adm-card" onSubmit={login}>
          <a href="#home" className="pp-back">← Back to site</a>
          <h1>ADMIN <span className="red">INBOX</span></h1>
          <p>Enter your admin key to read contact-form messages.</p>
          <input type="password" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Admin key" autoFocus required />
          <button className="pm-btn" type="submit">Open inbox →</button>
          {err && <p className="form-msg bad">⚠ {err}</p>}
          <small>The key is in <code>server/data/admin-key.txt</code></small>
        </form>
      </main>
    )
  }

  return (
    <main className="adm">
      <header className="adm-top">
        <div>
          <a href="#home" className="pp-back">← Back to site</a>
          <h1>INBOX<span className="red">.</span></h1>
        </div>
        <div className="adm-actions">
          <button className="db-toggle" onClick={() => load()}>↻ Refresh</button>
          <button className="db-toggle" onClick={exportCsv} disabled={!msgs.length}>⇩ Export CSV</button>
          <button className="db-toggle" onClick={() => { sessionStorage.removeItem(KEY); setKey('') }}>Lock</button>
        </div>
      </header>

      {stats && (
        <div className="db-kpis go adm-kpis">
          <div className="db-kpi" style={{ '--i': 0 }}><small>Total messages</small><b>{stats.total}</b></div>
          <div className="db-kpi" style={{ '--i': 1 }}><small>Unread</small><b>{stats.unread}</b></div>
          <div className="db-kpi" style={{ '--i': 2 }}><small>Last 7 days</small><b>{stats.week}</b></div>
          <div className="db-kpi" style={{ '--i': 3 }}><small>Auto refresh</small><b>15s</b></div>
        </div>
      )}
      {err && <p className="form-msg bad">⚠ {err}</p>}

      <div className="adm-bar">
        <div className="adm-tabs" role="tablist">
          {['all', 'unread', 'read'].map((f) => (
            <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <input className="adm-search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or message…" />
      </div>

      <div className="adm-list">
        {shown.length === 0 && <p className="adm-empty">No messages yet. When someone sends the contact form, it shows up here.</p>}
        {shown.map((m) => (
          <article key={m.id} className={`adm-msg ${m.is_read ? '' : 'unread'} ${openId === m.id ? 'open' : ''}`}>
            <button className="adm-row" onClick={() => toggle(m)} aria-expanded={openId === m.id}>
              <span className="adm-av">{m.name.charAt(0).toUpperCase()}</span>
              <span className="adm-who"><b>{m.name}</b><small>{m.email}</small></span>
              <span className="adm-prev">{m.message}</span>
              <time>{when(m.created_at)}</time>
            </button>
            {openId === m.id && (
              <div className="adm-body">
                <p>{m.message}</p>
                <div className="adm-btns">
                  <a className="pm-btn" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message on my portfolio')}`}>Reply by email ↗</a>
                  <button className="db-toggle" onClick={() => markRead(m, !m.is_read)}>{m.is_read ? 'Mark unread' : 'Mark read'}</button>
                  <button className="db-toggle danger" onClick={() => remove(m)}>Delete</button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  )
}
