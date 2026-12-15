# ParkFlow Frontend

Parking management frontend built with React and Vite. It uses mock data and React state only.

## Run the project
```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts
- `npm run dev` start the development server
- `npm run lint` check the code style
- `npm test` run the unit tests
- `npm run build` create the production build

## Demo accounts (password `Park@123`)
| Role | Email |
|---|---|
| Owner | owner@parkflow.rw |
| Manager | manager@parkflow.rw |
| Attendant | eric@citylot.rw |
| Cashier | cashier@parkflow.rw |

## Folder structure
```
src/
  components/   reusable UI pieces
  pages/        Login, Dashboard, VehicleEntry, Sessions, Reports
  context/      shared app state
  data/         mock users, lots and sessions
  utils/        validation, CSV and date helpers
```
