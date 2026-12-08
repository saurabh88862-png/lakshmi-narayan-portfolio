// Portfolio backend: stores contact-form messages in a SQLite database
// (Node's built-in node:sqlite — no extra packages) and serves a protected admin API.
//
//   POST   /api/messages          public  – save a contact message
//   GET    /api/messages          admin   – list messages (header x-admin-key)
//   PATCH  /api/messages/:id      admin   – { read: true|false }
//   DELETE /api/messages/:id      admin   – delete one message
//   GET    /api/stats             admin   – totals for the inbox header
//   GET    /api/health            public
import { DatabaseSync } from 'node:sqlite'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(here, 'data')
fs.mkdirSync(dataDir, { recursive: true })

/* ---------- admin key: env ADMIN_KEY, else a random one saved in server/data/admin-key.txt ---------- */
const keyFile = path.join(dataDir, 'admin-key.txt')
if (!process.env.ADMIN_KEY && !fs.existsSync(keyFile)) fs.writeFileSync(keyFile, randomBytes(18).toString('base64url') + '\n')
const ADMIN_KEY = (process.env.ADMIN_KEY || fs.readFileSync(keyFile, 'utf8')).trim()

/* ---------- database ---------- */
const db = new DatabaseSync(path.join(dataDir, 'portfolio.db'))
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS messages (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    NOT NULL,
    email      TEXT    NOT NULL,
    message    TEXT    NOT NULL,
    page       TEXT,
    ip         TEXT,
    user_agent TEXT,
    is_read    INTEGER NOT NULL DEFAULT 0,
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_messages_created ON messages(created_at DESC);
`)
const q = {
  insert: db.prepare('INSERT INTO messages (name, email, message, page, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?)'),
  list: db.prepare('SELECT id, name, email, message, page, is_read, created_at FROM messages ORDER BY id DESC LIMIT 500'),
  read: db.prepare('UPDATE messages SET is_read = ? WHERE id = ?'),
  del: db.prepare('DELETE FROM messages WHERE id = ?'),
  stats: db.prepare("SELECT COUNT(*) AS total, SUM(is_read = 0) AS unread, SUM(created_at >= datetime('now', '-7 days')) AS week FROM messages"),
}

/* ---------- helpers ---------- */
const send = (res, code, body) => {
  res.statusCode = code
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}
const readJson = (req) => new Promise((resolve, reject) => {
  let raw = ''
  req.on('data', (c) => { raw += c; if (raw.length > 20000) { reject(new Error('too large')); req.destroy() } })
  req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}) } catch { reject(new Error('bad json')) } })
  req.on('error', reject)
})
const isAdmin = (req) => {
  const got = Buffer.from(String(req.headers['x-admin-key'] || ''))
  const want = Buffer.from(ADMIN_KEY)
  return got.length === want.length && timingSafeEqual(got, want)
}
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/

// simple in-memory rate limit: 5 messages per IP per 10 minutes
const hits = new Map()
const limited = (ip) => {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  list.push(now)
  hits.set(ip, list)
  return list.length > 5
}

/* ---------- connect-style middleware (used by Vite in dev and by server.mjs in production) ---------- */
export async function api(req, res, next) {
  const url = new URL(req.url, 'http://x')
  if (!url.pathname.startsWith('/api/')) return next ? next() : send(res, 404, { error: 'Not found' })
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim()

  try {
    if (url.pathname === '/api/health') return send(res, 200, { ok: true })

    if (url.pathname === '/api/messages' && req.method === 'POST') {
      const b = await readJson(req)
      if (b.website) return send(res, 200, { ok: true }) // honeypot filled → silently ignore bots
      const name = clean(b.name, 100)
      const email = clean(b.email, 200).toLowerCase()
      const message = clean(b.message, 5000)
      if (!name) return send(res, 400, { error: 'Please enter your name.' })
      if (!EMAIL.test(email)) return send(res, 400, { error: 'Please enter a valid email address.' })
      if (message.length < 2) return send(res, 400, { error: 'Please write a message.' })
      if (limited(ip)) return send(res, 429, { error: 'Too many messages. Please try again in a few minutes.' })
      const r = q.insert.run(name, email, message, clean(req.headers.referer, 300), ip, clean(req.headers['user-agent'], 300))
      console.log(`[contact] new message #${r.lastInsertRowid} from ${name}`)
      return send(res, 201, { ok: true, id: Number(r.lastInsertRowid) })
    }

    // everything below is admin-only
    if (!isAdmin(req)) return send(res, 401, { error: 'Wrong admin key.' })

    if (url.pathname === '/api/stats' && req.method === 'GET') {
      const s = q.stats.get()
      return send(res, 200, { total: s.total || 0, unread: s.unread || 0, week: s.week || 0 })
    }
    if (url.pathname === '/api/messages' && req.method === 'GET') return send(res, 200, { messages: q.list.all() })

    const m = url.pathname.match(/^\/api\/messages\/(\d+)$/)
    if (m && req.method === 'PATCH') {
      const b = await readJson(req)
      q.read.run(b.read ? 1 : 0, Number(m[1]))
      return send(res, 200, { ok: true })
    }
    if (m && req.method === 'DELETE') {
      q.del.run(Number(m[1]))
      return send(res, 200, { ok: true })
    }
    return send(res, 404, { error: 'Not found' })
  } catch (e) {
    console.error('[api]', e.message)
    return send(res, e.message === 'bad json' ? 400 : 500, { error: 'Server error. Please try again.' })
  }
}

export const adminKeyLocation = process.env.ADMIN_KEY ? 'the ADMIN_KEY environment variable' : keyFile
