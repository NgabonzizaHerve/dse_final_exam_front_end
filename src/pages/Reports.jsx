import { useState } from 'react'
import { useApp } from '../context/AppContext'
import StatCard from '../components/StatCard'
import Field from '../components/Field'
import { LOTS, SLOT_IDS } from '../data/mock'
import { downloadCSV, toCSV } from '../utils/csv'
import { dayKey, fmtDateTime } from '../utils/format'

const COLUMNS = [
  { label: 'Ticket', get: (s) => s.id },
  { label: 'Plate', get: (s) => s.plate },
  { label: 'Type', get: (s) => s.type },
  { label: 'Slot', get: (s) => s.slot },
  { label: 'Entry', get: (s) => fmtDateTime(s.entry) },
  { label: 'Status', get: (s) => s.status },
  { label: 'Lot', get: (s) => s.lot },
]

const squash = (text) => text.replace(/\s/g, '').toLowerCase()

export default function Reports() {
  const { sessions } = useApp()
  const [fromDate, setFromDate] = useState('2026-12-01')
  const [toDate, setToDate] = useState('2026-12-31')
  const [lot, setLot] = useState(LOTS[0])
  const [query, setQuery] = useState('')

  const sessionsInRange = sessions.filter((s) => {
    const day = dayKey(s.entry)
    return s.lot === lot && day >= fromDate && day <= toDate
  })
  const activeCount = sessionsInRange.filter((s) => s.status === 'Active').length
  const capacity = SLOT_IDS.length
  const occupancy = Math.round((activeCount / capacity) * 100)
  const rows = sessionsInRange.filter((s) => squash(s.plate + s.id).includes(squash(query)))

  return (
    <>
      <h1>Reports</h1>

      <div className="filters" style={{ marginTop: 16 }}>
        <Field id="from" label="From">
          <input id="from" type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        </Field>
        <Field id="to" label="To">
          <input id="to" type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
        </Field>
        <Field id="lot" label="Parking lot">
          <select id="lot" value={lot} onChange={(e) => setLot(e.target.value)}>
            {LOTS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </Field>
      </div>

      <div className="stats">
        <StatCard label="Total sessions" value={sessionsInRange.length} />
        <StatCard label="Active sessions" value={activeCount} tone="blue" />
        <StatCard label="Available spaces" value={capacity - activeCount} tone="green" />
        <StatCard label="Occupied spaces" value={activeCount} tone="red" />
        <StatCard label="Occupancy" value={`${occupancy}%`} />
      </div>

      <div className="row" style={{ marginBottom: 12 }}>
        <input
          type="search"
          aria-label="Search report"
          placeholder="Search plate or ticket"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, minHeight: 48, padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: 10 }}
        />
        <button className="btn" disabled={rows.length === 0} onClick={() => downloadCSV('parkflow-report.csv', toCSV(rows, COLUMNS))}>
          Export CSV
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="empty">No records match your filters. Try a wider date range.</p>
      ) : (
        <div className="tablewrap">
          <table>
            <thead>
              <tr>{COLUMNS.map((col) => <th key={col.label}>{col.label}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((session) => (
                <tr key={session.id}>{COLUMNS.map((col) => <td key={col.label}>{col.get(session)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
