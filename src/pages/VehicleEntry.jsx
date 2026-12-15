import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Field from '../components/Field'
import SlotTile from '../components/SlotTile'
import SlotLegend from '../components/SlotLegend'
import { VEHICLE_TYPES } from '../data/mock'
import { validateEntry } from '../utils/validate'
import { fmtDateTime } from '../utils/format'

const emptyForm = { plate: '', type: 'Car', phone: '', slot: '' }

export default function VehicleEntry() {
  const { slots, sessions, register, preSlot, setPreSlot, setPage } = useApp()
  const [form, setForm] = useState({ ...emptyForm, slot: preSlot })
  const [photo, setPhoto] = useState(null)
  const [errors, setErrors] = useState({})
  const [ticket, setTicket] = useState(null)

  const updateField = (name, value) => setForm((prev) => ({ ...prev, [name]: value }))

  const handlePhoto = (event) => {
    const file = event.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Choose an image file' }))
      return
    }
    setErrors((prev) => ({ ...prev, photo: undefined }))
    setPhoto(URL.createObjectURL(file))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validateEntry(form, sessions, slots)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setTicket(register({ ...form, photo }))
    setPreSlot('')
  }

  const registerAnother = () => {
    setTicket(null)
    setForm(emptyForm)
    setPhoto(null)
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
          <button className="btn sec" onClick={registerAnother}>Register another</button>
        </div>
      </div>
    )
  }

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 560 }}>
      <h1>Vehicle entry</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Register a vehicle and assign a slot</p>

      {errorCount > 0 && (
        <div className="banner" role="alert">Please fix {errorCount} {errorCount === 1 ? 'error' : 'errors'}</div>
      )}

      <Field id="plate" label="Vehicle registration number" error={errors.plate}>
        <input
          id="plate"
          value={form.plate}
          onChange={(e) => updateField('plate', e.target.value.toUpperCase())}
          placeholder="RAD 000 A"
          style={{ fontSize: 20 }}
        />
      </Field>

      <Field id="type" label="Vehicle type" error={errors.type}>
        <div className="row" role="group" aria-label="Vehicle type">
          {VEHICLE_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={'chip' + (form.type === type ? ' on' : '')}
              aria-pressed={form.type === type}
              onClick={() => updateField('type', type)}
            >
              {type}
            </button>
          ))}
        </div>
      </Field>

      <Field id="phone" label="Customer phone number (optional)" error={errors.phone}>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          placeholder="+250 78X XXX XXX"
        />
      </Field>

      <Field id="slot" label={`Parking slot${form.slot ? `: ${form.slot}` : ''}`} error={errors.slot}>
        <SlotLegend />
        <div className="slots">
          {slots.map((slot) => (
            <SlotTile key={slot.id} slot={slot} selected={form.slot === slot.id} onClick={() => updateField('slot', slot.id)} />
          ))}
        </div>
      </Field>

      <Field id="photo" label="Vehicle photo" error={errors.photo}>
        <div className="photo">
          {photo ? <img src={photo} alt="Vehicle preview" /> : <div className="thumb" aria-hidden="true">📷</div>}
          <label className="btn sec" style={{ display: 'inline-grid', placeItems: 'center' }}>
            {photo ? 'Retake photo' : 'Take or choose photo'}
            <input id="photo" type="file" accept="image/*" capture="environment" onChange={handlePhoto} hidden />
          </label>
          {photo && <button type="button" className="btn danger sm" onClick={() => setPhoto(null)}>Remove</button>}
        </div>
      </Field>

      <div className="row">
        <button type="button" className="btn ghost" onClick={() => setPage('dashboard')}>Cancel</button>
        <button className="btn" style={{ flex: 1 }}>Register Vehicle{form.slot ? ` in ${form.slot}` : ''}</button>
      </div>
    </form>
  )
}
