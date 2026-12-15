import { expect, it } from 'vitest'
import { toCSV } from './csv'

it('builds CSV with a header and escaped quotes', () => {
  const csv = toCSV([{ a: 'x"y', b: 2 }], [{ label: 'A', get: (r) => r.a }, { label: 'B', get: (r) => r.b }])
  expect(csv).toBe('A,B\n"x""y","2"')
})
