// Production server: serves the built site (dist/) + the /api backend on one port.
//   npm run build   →   node server/server.mjs   (PORT env optional, default 8080)
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { api, adminKeyLocation } from './api.mjs'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.ico': 'image/x-icon' }

http.createServer((req, res) => {
  api(req, res, () => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = path.normalize(path.join(dist, p))
    if (!file.startsWith(dist)) { res.statusCode = 403; return res.end() }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(dist, 'index.html')
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  })
}).listen(process.env.PORT || 8080, () => {
  console.log(`Portfolio + backend on http://localhost:${process.env.PORT || 8080}`)
  console.log(`Admin inbox: /#admin  (key in ${adminKeyLocation})`)
})
