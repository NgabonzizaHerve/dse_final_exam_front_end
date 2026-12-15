const quote = (value) => `"${String(value).replace(/"/g, '""')}"`

export function toCSV(rows, columns) {
  const header = columns.map((col) => col.label).join(',')
  const lines = rows.map((row) => columns.map((col) => quote(col.get(row))).join(','))
  return [header, ...lines].join('\n')
}

export function downloadCSV(fileName, text) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }))
  link.download = fileName
  link.click()
  URL.revokeObjectURL(link.href)
}
