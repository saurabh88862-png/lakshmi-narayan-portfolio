// Starts Vite with the portable Node on PATH (esbuild-wasm spawns `node`).
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
process.env.PATH = path.dirname(process.execPath) + path.delimiter + process.env.PATH
process.chdir(root)

const { createServer } = await import('vite')
const { api, adminKeyLocation } = await import('./server/api.mjs')
// backend runs inside the dev server: /api/* is handled by server/api.mjs
const backend = { name: 'portfolio-backend', configureServer: (s) => { s.middlewares.use(api) } }
const server = await createServer({ root, plugins: [backend], server: { port: 5173, watch: { ignored: ['**/server/data/**'] } } })
await server.listen()
server.printUrls()
console.log(`  ➜  Backend: /api  ·  Admin inbox: http://localhost:5173/#admin  (key in ${adminKeyLocation})`)
