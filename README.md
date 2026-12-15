# ParkFlow Frontend

Digital parking management frontend (React + Vite). Uses mock data and React state only. No backend or database.

**Live URL:** _add your Netlify or Vercel link here after deploying_

## Run
```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:5173
npm run lint
npm test
npm run build
```

## Demo accounts (password `Park@123`)
| Role | Email | Can see |
|---|---|---|
| Owner | owner@parkflow.rw | Dashboard, Entry, Sessions, Reports |
| Manager | manager@parkflow.rw | Dashboard, Entry, Sessions, Reports |
| Attendant | eric@citylot.rw | Dashboard, Entry, Sessions |
| Cashier | cashier@parkflow.rw | Dashboard, Sessions, Reports |

## Features
- Login with email or phone, show/hide password, validation and error messages
- Dashboard: total, available, occupied, active sessions, 20 slots, filters (all, available, occupied)
- Vehicle entry: validation, duplicate and occupied-slot prevention, photo preview and removal, entry ticket
- Active sessions: search by plate or ticket, empty state, Exit button, new vehicles appear automatically
- Reports: date and lot filters, summary cards, search, CSV export, empty state
- Responsive (mobile bottom nav, desktop top nav), accessible labels, PWA manifest and metadata

## Structure
`src/components` reusable UI, `src/pages` screens, `src/context` app state, `src/data` mock data, `src/utils` validation, CSV, formatting (with tests).

## DevOps
GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests and build on every push. Deploy: connect the repo to Netlify or Vercel (build `npm run build`, output `dist`).
