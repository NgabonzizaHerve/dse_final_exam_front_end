import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { LOTS } from '../data/mock'
import { fmtDateTime } from '../utils/format'

export default function Sessions() {
  const { sessions, exitSession } = useApp()
  const [q, setQ] = useState('')
  const clean = (v) => v.replace(/\s/g, '').toLowerCase()
  const active = sessions.filter((s) => s.status === 'Active' && s.lot === LOTS[0])
  const list = active.filter((s) => clean(s.plate + s.id).includes(clean(q)))

  return (
    <>
      <h1>Active sessions <span className="tag Active">{active.length}</span></h1>
      <div className="field" style={{ marginTop: 16 }}>
        <label htmlFor="q">Search by plate or ticket number</label>
        <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="RAD 412 B or PF-2026-0148" />
      </div>
      {list.length === 0 && <p className="empty">{q ? `No active session matches “${q}”.` : 'No vehicles are parked right now.'}</p>}
      {list.map((s) => (
        <div key={s.id} className="card sess">
          {s.photo ? <img className="thumb" src={s.photo} alt={`Entry photo of ${s.plate}`} /> : <div className="thumb" aria-hidden="true">🚗</div>}
          <div className="grow">
            <small>{s.id}</small>
            <p><b>{s.plate}</b> · {s.type}</p>
            <small>Slot {s.slot} · {fmtDateTime(s.entry)} · <span className={'tag ' + s.status}>{s.status}</span></small>
          </div>
          <button className="btn danger sm" onClick={() => exitSession(s.id)} aria-label={`Exit ${s.plate}`}>Exit</button>
        </div>
      ))}
    </>
  )
}
