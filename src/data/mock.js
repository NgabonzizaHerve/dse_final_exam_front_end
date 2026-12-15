export const LOTS = ['City Centre Lot – Kigali', 'Nyabugogo Lot – Kigali']
export const SLOT_IDS = ['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5','C1','C2','C3','C4','C5','M1','M2','M3','M4','M5']
export const VEHICLE_TYPES = ['Car', 'Motorbike', 'Minibus', 'Truck']

export const USERS = [
  { name: 'Grace Uwase', role: 'Owner', email: 'owner@parkflow.rw', phone: '+250788000001', password: 'Park@123' },
  { name: 'Jean Bosco Habimana', role: 'Manager', email: 'manager@parkflow.rw', phone: '+250788000002', password: 'Park@123' },
  { name: 'Eric Mugisha', role: 'Attendant', email: 'eric@citylot.rw', phone: '+250788000003', password: 'Park@123' },
  { name: 'Aline Ingabire', role: 'Cashier', email: 'cashier@parkflow.rw', phone: '+250788000004', password: 'Park@123' },
]

const makeSession = (n, plate, type, slot, day, time, status = 'Active', lot = LOTS[0]) => ({
  id: `PF-2026-${String(n).padStart(4, '0')}`, plate, type, slot, phone: '', photo: null,
  entry: `2026-12-${day}T${time}:00`, status, lot,
})

export const SESSIONS = [
  makeSession(148, 'RAD 412 B', 'Car', 'A1', 15, '08:15'),
  makeSession(149, 'RAE 090 K', 'Motorbike', 'B4', 15, '09:40'),
  makeSession(150, 'RAB 733 C', 'Minibus', 'A3', 15, '10:05'),
  makeSession(147, 'RAF 551 A', 'Car', 'B1', 15, '07:50'),
  makeSession(146, 'RAG 120 D', 'Car', 'C1', 15, '07:30'),
  makeSession(145, 'RAH 305 E', 'Motorbike', 'M2', 15, '07:10'),
  makeSession(144, 'RAC 218 F', 'Car', 'B2', 14, '16:20', 'Completed'),
  makeSession(143, 'RAJ 877 G', 'Truck', 'C3', 14, '11:05', 'Completed'),
  makeSession(142, 'RAK 640 H', 'Car', 'A2', 13, '09:00', 'Completed'),
  makeSession(141, 'RAL 118 J', 'Minibus', 'C2', 12, '14:45', 'Completed'),
  makeSession(140, 'RAM 502 L', 'Motorbike', 'M1', 11, '08:30', 'Completed'),
  makeSession(139, 'RAN 906 M', 'Car', 'A5', 14, '12:10', 'Completed', LOTS[1]),
  makeSession(138, 'RAP 331 N', 'Car', 'B3', 13, '17:35', 'Completed', LOTS[1]),
]
