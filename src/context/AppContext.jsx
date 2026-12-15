import { createContext, useContext, useMemo, useState } from 'react'
import { LOTS, SESSIONS, SLOT_IDS, USERS } from '../data/mock'
import { normPhone, normPlate } from '../utils/validate'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('dashboard')
  const [sessions, setSessions] = useState(SESSIONS)
  const [preSlot, setPreSlot] = useState('')
  const [nextTicket, setNextTicket] = useState(151)

  const slots = useMemo(
    () =>
      SLOT_IDS.map((id) => {
        const parked = sessions.find((s) => s.status === 'Active' && s.slot === id && s.lot === LOTS[0])
        return { id, occupied: Boolean(parked), plate: parked?.plate }
      }),
    [sessions],
  )

  const login = (identifier, password) => {
    const key = identifier.trim().toLowerCase()
    const found = USERS.find((u) => (u.email === key || u.phone === normPhone(key)) && u.password === password)
    if (found) {
      setUser(found)
      setPage('dashboard')
    }
    return Boolean(found)
  }

  const logout = () => setUser(null)

  const register = (details) => {
    const session = {
      ...details,
      plate: normPlate(details.plate),
      id: `PF-2026-${String(nextTicket).padStart(4, '0')}`,
      entry: new Date().toISOString(),
      status: 'Active',
      lot: LOTS[0],
    }
    setNextTicket((n) => n + 1)
    setSessions((list) => [session, ...list])
    return session
  }

  const exitSession = (id) =>
    setSessions((list) => list.map((s) => (s.id === id ? { ...s, status: 'Completed' } : s)))

  const value = { user, page, setPage, sessions, slots, preSlot, setPreSlot, login, logout, register, exitSession }
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
