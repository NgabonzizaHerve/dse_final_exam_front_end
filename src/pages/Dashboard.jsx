import { useState } from 'react'
import { useApp } from '../context/AppContext'
import StatCard from '../components/StatCard'
import SlotTile from '../components/SlotTile'
import SlotLegend from '../components/SlotLegend'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'available', label: 'Available' },
  { key: 'occupied', label: 'Occupied' },
]

export default function Dashboard() {
  const { user, slots, sessions, setPage, setPreSlot } = useApp()
  const [filter, setFilter] = useState('all')

  const availableCount = slots.filter((slot) => !slot.occupied).length
  const occupiedCount = slots.length - availableCount
  const activeCount = sessions.filter((session) => session.status === 'Active').length
  const canRegister = user.role !== 'Cashier'

  const visibleSlots = slots.filter((slot) => {
    if (filter === 'available') return !slot.occupied
    if (filter === 'occupied') return slot.occupied
    return true
  })

  const openEntry = (slotId = '') => {
    setPreSlot(slotId)
    setPage('entry')
  }

  return (
    <>
      <h1>Hello, {user.name.split(' ')[0]}</h1>
      <p className="muted">City Centre Lot – Kigali</p>

      <div className="stats">
        <StatCard label="Total slots" value={slots.length} />
        <StatCard label="Available" value={availableCount} tone="green" />
        <StatCard label="Occupied" value={occupiedCount} tone="red" />
        <StatCard label="Active sessions" value={activeCount} tone="blue" />
      </div>

      {canRegister && (
        <div className="row">
          <button className="btn" onClick={() => openEntry()}>Vehicle Entry</button>
          <button className="btn sec" onClick={() => setPage('sessions')}>Vehicle Exit</button>
        </div>
      )}

      <h2>Parking slots</h2>
      <div className="row" role="group" aria-label="Filter slots">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            className={'chip' + (filter === key ? ' on' : '')}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <SlotLegend />

      {visibleSlots.length === 0 ? (
        <p className="empty">No slots match this filter.</p>
      ) : (
        <div className="slots">
          {visibleSlots.map((slot) => (
            <SlotTile key={slot.id} slot={slot} onClick={canRegister ? () => openEntry(slot.id) : undefined} />
          ))}
        </div>
      )}
    </>
  )
}
