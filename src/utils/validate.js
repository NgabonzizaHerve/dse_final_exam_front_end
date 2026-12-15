export const normPlate = (v = '') => v.toUpperCase().replace(/\s+/g, ' ').trim()
export const normPhone = (v = '') => v.replace(/\s/g, '').replace(/^0/, '+250')
export const isEmailOrPhone = (v) => /^\S+@\S+\.\S+$/.test(v.trim()) || /^(\+250|0)7\d{8}$/.test(v.replace(/\s/g, ''))

// slots: [{ id, occupied }]. Returns an object of error messages (empty = valid).
export function validateEntry({ plate, type, phone, slot }, sessions, slots) {
  const e = {}
  const p = normPlate(plate)
  if (!p) e.plate = 'Plate number is required'
  else if (!/^R[A-Z]{2} ?\d{3} ?[A-Z]$/.test(p)) e.plate = 'Use the format RAD 412 B'
  else if (sessions.some((x) => x.status === 'Active' && x.plate.replace(/ /g, '') === p.replace(/ /g, '')))
    e.plate = 'This vehicle is already parked'
  if (!type) e.type = 'Choose a vehicle type'
  if (phone && !/^(\+250|0)7\d{8}$/.test(phone.replace(/\s/g, ''))) e.phone = 'Enter a valid phone number'
  const found = slots.find((x) => x.id === slot)
  if (!slot) e.slot = 'Select a parking slot'
  else if (!found || found.occupied) e.slot = 'This slot is occupied'
  return e
}
