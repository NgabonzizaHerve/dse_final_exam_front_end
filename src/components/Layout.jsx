import { useEffect } from 'react'
import { useApp } from '../context/AppContext'

const ALL = ['dashboard', 'entry', 'sessions', 'reports']
const NAV = { Owner: ALL, Manager: ALL, Attendant: ['dashboard', 'entry', 'sessions'], Cashier: ['dashboard', 'sessions', 'reports'] }
export const LABELS = { dashboard: 'Dashboard', entry: 'Vehicle Entry', sessions: 'Sessions', reports: 'Reports' }
const ICONS = { dashboard: '▦', entry: '＋', sessions: '☰', reports: '▤' }

export default function Layout({ children }) {
  const { user, logout, page, setPage } = useApp()
  useEffect(() => { document.title = `${LABELS[page]} | ParkFlow` }, [page])
  return (
    <div className="app">
      <header className="top">
        <div className="brand"><span className="logo">P</span>ParkFlow</div>
        <div className="who">
          <div><strong>{user.name}</strong><small>{user.role}</small></div>
          <button className="btn ghost sm" onClick={logout}>Log out</button>
        </div>
      </header>
      <nav className="nav" aria-label="Main">
        {NAV[user.role].map((k) => (
          <button key={k} className={k === page ? 'active' : ''} aria-current={k === page ? 'page' : undefined} onClick={() => setPage(k)}>
            <span aria-hidden="true">{ICONS[k]}</span>{LABELS[k]}
          </button>
        ))}
      </nav>
      <main>{children}</main>
    </div>
  )
}
