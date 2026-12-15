import { useState } from 'react'
import { useApp } from '../context/AppContext'
import StatCard from '../components/StatCard'
import Field from '../components/Field'
import { LOTS, SLOT_IDS } from '../data/mock'
import { downloadCSV, toCSV } from '../utils/csv'
import { dayKey, fmtDateTime } from '../utils/format'

const COLS = [
  { label: 'Ticket', get: (s) => s.id }, { label: 'Plate', get: (s) => s.plate }, { label: 'Type', get: (s) => s.type },
  { label: 'Slot', get: (s) => s.slot }, { label: 'Entry', get: (s) => fmtDateTime(s.entry) }, { label: 'Status', get: (s) => s.status },
  { label: 'Lot', get: (s) => s.lot },
]

export default function Reports() {
  const { sessions } = useApp()
  const [from, setFrom] = useState('2026-12-01')
  const [to, setTo] = useState('2026-12-31')
  const [lot, setLot] = useState(LOTS[0])
  const [q, setQ] = useState('')

  const inRange = sessions.filter((s) => s.lot === lot && dayKey(s.entry) >= from && dayKey(s.entry) <= to)
  const active = inRange.filter((s) => s.status === 'Active').length
  const cap = SLOT_IDS.length
  const pct = Math.round((active / cap) * 100)
  const rows = inRange.filter((s) => (s.plate + s.id).replace(/\s/g, '').toLowerCase().includes(q.replace(/\s/g, '').toLowerCase()))

  return (
    <>
      <h1>Reports</h1>
      <div className="filters" style={{ marginTop: 16 }}>
        <Field id="from" label="From"><input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field id="to" label="To"><input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} /></Field>
        <Field id="lot" label="Parking lot">
          <select id="lot" value={lot} onChange={(e) => setLot(e.target.value)}>{LOTS.map((l) => <option key={l}>{l}</option>)}</select>
        </Field>
      </div>
      <div className="stats" style={{ gridTemplateColumns: undefined }}>
        <StatCard label="Total sessions" value={inRange.length} />
        <StatCard label="Active sessions" value={active} tone="blue" />
        <StatCard label="Available spaces" value={cap - active} tone="green" />
        <StatCard label="Occupied spaces" value={active} tone="red" />
        <StatCard label="Occupancy" value={`${pct}%`} />
      </div>
      <div className="row" style={{ marginBottom: 12 }}>
        <input type="search" aria-label="Search report" placeholder="Search plate or ticket" value={q} onChange={(e) => setQ(e.target.value)}
          style={{ flex: 1, minHeight: 48, padding: '0 12px', border: '1px solid #D1D5DB', borderRadius: 10 }} />
        <button className="btn" disabled={!rows.length} onClick={() => downloadCSV('parkflow-report.csv', toCSV(rows, COLS))}>Export CSV</button>
      </div>
      {rows.length === 0 ? <p className="empty">No records match your filters. Try a wider date range.</p> : (
        <div className="tablewrap">
          <table>
            <thead><tr>{COLS.map((c) => <th key={c.label}>{c.label}</th>)}</tr></thead>
            <tbody>{rows.map((s) => <tr key={s.id}>{COLS.map((c) => <td key={c.label}>{c.get(s)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </>
  )
}
