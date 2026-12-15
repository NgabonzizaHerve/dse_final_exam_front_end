import { describe, expect, it } from 'vitest'
import { validateEntry, normPlate } from './validate'

const slots = [{ id: 'A1', occupied: true }, { id: 'A2', occupied: false }]
const sessions = [{ plate: 'RAD 412 B', status: 'Active' }]

describe('validateEntry', () => {
  it('accepts a valid registration', () => {
    expect(validateEntry({ plate: 'rae 090 k', type: 'Car', phone: '0788123456', slot: 'A2' }, sessions, slots)).toEqual({})
  })
  it('blocks duplicate vehicles and occupied slots', () => {
    const e = validateEntry({ plate: 'RAD412B', type: 'Car', phone: '', slot: 'A1' }, sessions, slots)
    expect(e.plate).toMatch(/already parked/)
    expect(e.slot).toMatch(/occupied/)
  })
  it('requires a plate and rejects short phone numbers', () => {
    const e = validateEntry({ plate: '', type: 'Car', phone: '078', slot: 'A2' }, [], slots)
    expect(e.plate).toBe('Plate number is required')
    expect(e.phone).toBe('Enter a valid phone number')
  })
  it('normalises plates', () => { expect(normPlate('  rad   412 b ')).toBe('RAD 412 B') })
})
