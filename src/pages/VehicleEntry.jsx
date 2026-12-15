import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Field from '../components/Field'
import SlotTile from '../components/SlotTile'
import SlotLegend from '../components/SlotLegend'
import { VEHICLE_TYPES } from '../data/mock'
import { validateEntry } from '../utils/validate'
import { fmtDateTime } from '../utils/format'

export default function VehicleEntry() {
  const { slots, sessions, register, preSlot, setPreSlot, setPage } = useApp()
  const [f, setF] = useState({ plate: '', type: 'Car', phone: '', slot: preSlot })
  const [photo, setPhoto] = useState(null)
  const [err, setErr] = useState({})
  const [ticket, setTicket] = useState(null)
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }))

  const onPhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setErr((x) => ({ ...x, photo: 'Choose an image file' }))
    setErr((x) => ({ ...x, photo: undefined }))
    setPhoto(URL.createObjectURL(file))
  }
  const submit = (e) => {
    e.preventDefault()
    const v = validateEntry(f, sessions, slots)
    setErr(v)
    if (Object.keys(v).length) return
    setTicket(register({ ...f, photo }))
    setPreSlot('')
  }

  if (ticket) {
    return (
      <div className="card" style={{ textAlign: 'center' }} role="status">
        <h1 style={{ color: 'var(--green)' }}>✓ Vehicle registered</h1>
        <p className="muted">Entry ticket</p>
        <h2>{ticket.id}</h2>
        <p><b>{ticket.plate}</b> · {ticket.type} · Slot {ticket.slot}</p>
        <p className="muted">{fmtDateTime(ticket.entry)}</p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 16 }}>
          <button className="btn" onClick={() => setPage('sessions')}>View session</button>
          <button className="btn sec" onClick={() => { setTicket(null); setF({ plate: '', type: 'Car', phone: '', slot: '' }); setPhoto(null) }}>Register another</button>
        </div>
      </div>
    )
  }

  const count = Object.values(err).filter(Boolean).length
  return (
    <form onSubmit={submit} noValidate style={{ maxWidth: 560 }}>
      <h1>Vehicle entry</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Register a vehicle and assign a slot</p>
      {count > 0 && <div className="banner" role="alert">Please fix {count} {count === 1 ? 'error' : 'errors'}</div>}
      <Field id="plate" label="Vehicle registration number" error={err.plate}>
        <input id="plate" value={f.plate} onChange={(e) => set('plate', e.target.value.toUpperCase())} placeholder="RAD 000 A" style={{ fontSize: 20 }} />
      </Field>
      <Field id="type" label="Vehicle type" error={err.type}>
        <div className="row" role="group" aria-label="Vehicle type">
          {VEHICLE_TYPES.map((t) => (
            <button key={t} type="button" className={'chip' + (f.type === t ? ' on' : '')} aria-pressed={f.type === t} onClick={() => set('type', t)}>{t}</button>
          ))}
        </div>
      </Field>
      <Field id="phone" label="Customer phone number (optional)" error={err.phone}>
        <input id="phone" type="tel" inputMode="numeric" value={f.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+250 78X XXX XXX" />
      </Field>
      <Field id="slot" label={`Parking slot${f.slot ? `: ${f.slot}` : ''}`} error={err.slot}>
        <SlotLegend />
        <div className="slots">
          {slots.map((s) => <SlotTile key={s.id} slot={s} selected={f.slot === s.id} onClick={() => set('slot', s.id)} />)}
        </div>
      </Field>
      <Field id="photo" label="Vehicle photo" error={err.photo}>
        <div className="photo">
          {photo ? <img src={photo} alt="Vehicle preview" /> : <div className="thumb" aria-hidden="true">📷</div>}
          <label className="btn sec" style={{ display: 'inline-grid', placeItems: 'center' }}>
            {photo ? 'Retake photo' : 'Take or choose photo'}
            <input id="photo" type="file" accept="image/*" capture="environment" onChange={onPhoto} hidden />
          </label>
          {photo && <button type="button" className="btn danger sm" onClick={() => setPhoto(null)}>Remove</button>}
        </div>
      </Field>
      <div className="row">
        <button type="button" className="btn ghost" onClick={() => setPage('dashboard')}>Cancel</button>
        <button className="btn" style={{ flex: 1 }}>Register Vehicle{f.slot ? ` in ${f.slot}` : ''}</button>
      </div>
    </form>
  )
}
