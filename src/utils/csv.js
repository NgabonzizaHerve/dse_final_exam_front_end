export const toCSV = (rows, cols) =>
  [cols.map((c) => c.label).join(','),
   ...rows.map((r) => cols.map((c) => `"${String(c.get(r)).replace(/"/g, '""')}"`).join(','))].join('\n')

export function downloadCSV(name, text) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  a.download = name
  a.click()
  URL.revokeObjectURL(a.href)
}
