# Lakshmi Narayan Ray — Portfolio

Java Full-Stack Developer & Software Tester. An animated, 3D portfolio built with **React + Vite**, with a small **Node.js backend** that saves contact-form messages to a database.

## Highlights
- 3D glass-cut hero photo animation (auto, hover and click)
- Big animated **At a Glance** stats
- **15 projects** — 3D ring → grid, click any card for a 3D viewer, and a **full case-study page** for every project (overview, problem / solution, modules, screens, architecture, workflow, testing, outcomes)
- Colour-changing rotating diamond photo (About)
- Animated **Dev Skills** and a **Dashboard** with charts (line, gauges, columns, bars + table view)
- Rotating diamond stars across the site, with a star burst on every click
- Contact form → **backend** (SQLite) → private **Admin Inbox** at `/#admin`
- SEO meta tags, JSON-LD, lazy images, fast load

## Tech
React 18 · Vite 5 · CSS 3D animations · Canvas · Node.js (built-in `node:sqlite`, no extra backend packages)

## Run locally
```bash
npm install
node dev.mjs          # site + backend on http://localhost:5173
```
Admin inbox: http://localhost:5173/#admin — the admin key is created on first start in `server/data/admin-key.txt` (or set the `ADMIN_KEY` environment variable).

## Production
```bash
npm run build
npm start             # serves dist/ + /api on http://localhost:8080 (PORT env optional)
```

## Backend API
| Method | Path | Access |
|---|---|---|
| POST | `/api/messages` | public — save a contact message |
| GET | `/api/messages` | admin (`x-admin-key` header) |
| PATCH | `/api/messages/:id` | admin — mark read / unread |
| DELETE | `/api/messages/:id` | admin |
| GET | `/api/stats` | admin |
| GET | `/api/health` | public |

## Edit content
- Profile, projects, skills, stats: `src/data.js`
- Full project case studies: `src/details.js`

## Contact
- Email: lakshminarayanray@gmail.com
- Phone / WhatsApp: +91 83177 26728
