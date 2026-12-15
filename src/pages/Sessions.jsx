import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { LOTS } from '../data/mock'
import { fmtDateTime } from '../utils/format'

const squash = (text) => text.replace(/\s/g, '').toLowerCase()

export default function Sessions() {
  const { sessions, exitSession } = useApp()
  const [query, setQuery] = useState('')

  const activeSessions = sessions.filter((s) => s.status === 'Active' && s.lot === LOTS[0])
  const results = activeSessions.filter((s) => squash(s.plate + s.id).includes(squash(query)))

  return (
    <>
      <h1>Active sessions <span className="tag Active">{activeSessions.length}</span></h1>

      <div className="field" style={{ marginTop: 16 }}>
        <label htmlFor="search">Search by plate or ticket number</label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="RAD 412 B or PF-2026-0148"
        />
      </div>

      {results.length === 0 && (
        <p className="empty">{query ? `No active session matches “${query}”.` : 'No vehicles are parked right now.'}</p>
      )}

      {results.map((session) => (
        <div key={session.id} className="card sess">
          {session.photo ? (
            <img className="thumb" src={session.photo} alt={`Entry photo of ${session.plate}`} />
          ) : (
            <div className="thumb" aria-hidden="true">🚗</div>
          )}
          <div className="grow">
            <small>{session.id}</small>
            <p><b>{session.plate}</b> · {session.type}</p>
            <small>
              Slot {session.slot} · {fmtDateTime(session.entry)} · <span className={'tag ' + session.status}>{session.status}</span>
            </small>
          </div>
          <button className="btn danger sm" onClick={() => exitSession(session.id)} aria-label={`Exit ${session.plate}`}>
            Exit
          </button>
        </div>
      ))}
    </>
  )
}
