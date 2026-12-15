import { createContext, useContext, useMemo, useState } from 'react'
import { LOTS, SESSIONS, SLOT_IDS, USERS } from '../data/mock'
import { normPhone, normPlate } from '../utils/validate'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [sessions, setSessions] = useState(SESSIONS)
  const [preSlot, setPreSlot] = useState('')
  const [counter, setCounter] = useState(151)

  const slots = useMemo(() => SLOT_IDS.map((id) => {
    const a = sessions.find((x) => x.status === 'Active' && x.slot === id && x.lot === LOTS[0])
    return { id, occupied: !!a, plate: a?.plate }
  }), [sessions])

  const login = (id, pw) => {
    const key = id.trim().toLowerCase()
    const u = USERS.find((x) => (x.email === key || x.phone === normPhone(key)) && x.password === pw)
    if (u) { setUser(u); setPage('dashboard') }
    return !!u
  }
  const logout = () => setUser(null)
  const register = (d) => {
    const ticket = { ...d, plate: normPlate(d.plate), id: `PF-2026-${String(counter).padStart(4, '0')}`,
      entry: new Date().toISOString(), status: 'Active', lot: LOTS[0] }
    setCounter((c) => c + 1)
    setSessions((x) => [ticket, ...x])
    return ticket
  }
  const exitSession = (id) => setSessions((x) => x.map((s) => (s.id === id ? { ...s, status: 'Completed' } : s)))

  return (
    <Ctx.Provider value={{ user, page, setPage, sessions, slots, preSlot, setPreSlot, login, logout, register, exitSession }}>
      {children}
    </Ctx.Provider>
  )
}
