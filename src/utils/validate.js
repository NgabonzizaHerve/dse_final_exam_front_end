export const normPlate = (value = '') => value.toUpperCase().replace(/\s+/g, ' ').trim()
export const normPhone = (value = '') => value.replace(/\s/g, '').replace(/^0/, '+250')

const PHONE_PATTERN = /^(\+250|0)7\d{8}$/
const PLATE_PATTERN = /^R[A-Z]{2} ?\d{3} ?[A-Z]$/

export const isEmailOrPhone = (value) =>
  /^\S+@\S+\.\S+$/.test(value.trim()) || PHONE_PATTERN.test(value.replace(/\s/g, ''))

export function validateEntry({ plate, type, phone, slot }, sessions, slots) {
  const errors = {}
  const cleanPlate = normPlate(plate)
  const compact = (text) => text.replace(/ /g, '')

  if (!cleanPlate) {
    errors.plate = 'Plate number is required'
  } else if (!PLATE_PATTERN.test(cleanPlate)) {
    errors.plate = 'Use the format RAD 412 B'
  } else if (sessions.some((s) => s.status === 'Active' && compact(s.plate) === compact(cleanPlate))) {
    errors.plate = 'This vehicle is already parked'
  }

  if (!type) errors.type = 'Choose a vehicle type'

  if (phone && !PHONE_PATTERN.test(phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid phone number'
  }

  const chosenSlot = slots.find((s) => s.id === slot)
  if (!slot) {
    errors.slot = 'Select a parking slot'
  } else if (!chosenSlot || chosenSlot.occupied) {
    errors.slot = 'This slot is occupied'
  }

  return errors
}
