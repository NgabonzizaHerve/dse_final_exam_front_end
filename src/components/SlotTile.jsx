export default function SlotTile({ slot, selected, onClick }) {
  const state = slot.occupied ? 'occupied' : selected ? 'selected' : 'available'
  return (
    <button type="button" className={`slot ${state}`} disabled={slot.occupied} onClick={onClick}
      aria-pressed={selected} aria-label={`Slot ${slot.id}, ${slot.occupied ? 'occupied by ' + slot.plate : 'available'}`}>
      <b>{slot.id}</b>
      <span>{slot.occupied ? `🚗 ${slot.plate}` : '● Free'}</span>
      {selected && <i className="tick">✓</i>}
    </button>
  )
}
