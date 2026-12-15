import { useState } from 'react'
import { useApp } from '../context/AppContext'
import StatCard from '../components/StatCard'
import SlotTile from '../components/SlotTile'
import SlotLegend from '../components/SlotLegend'

const FILTERS = [['all', 'All'], ['available', 'Available'], ['occupied', 'Occupied']]

export default function Dashboard() {
  const { user, slots, sessions, setPage, setPreSlot } = useApp()
  const [filter, setFilter] = useState('all')
  const available = slots.filter((s) => !s.occupied).length
  const active = sessions.filter((s) => s.status === 'Active').length
  const canRegister = user.role !== 'Cashier'
  const shown = slots.filter((s) => filter === 'all' || (filter === 'available') === !s.occupied)
  const pick = (id) => { setPreSlot(id); setPage('entry') }

  return (
    <>
      <h1>Hello, {user.name.split(' ')[0]}</h1>
      <p className="muted">City Centre Lot – Kigali</p>
      <div className="stats">
        <StatCard label="Total slots" value={slots.length} />
        <StatCard label="Available" value={available} tone="green" />
        <StatCard label="Occupied" value={slots.length - available} tone="red" />
        <StatCard label="Active sessions" value={active} tone="blue" />
      </div>
      {canRegister && (
        <div className="row">
          <button className="btn" onClick={() => { setPreSlot(''); setPage('entry') }}>Vehicle Entry</button>
          <button className="btn sec" onClick={() => setPage('sessions')}>Vehicle Exit</button>
        </div>
      )}
      <h2>Parking slots</h2>
      <div className="row" role="group" aria-label="Filter slots">
        {FILTERS.map(([k, l]) => (
          <button key={k} className={'chip' + (filter === k ? ' on' : '')} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>
        ))}
      </div>
      <SlotLegend />
      {shown.length === 0 ? <p className="empty">No slots match this filter.</p> : (
        <div className="slots">
          {shown.map((s) => <SlotTile key={s.id} slot={s} onClick={canRegister ? () => pick(s.id) : undefined} />)}
        </div>
      )}
    </>
  )
}
