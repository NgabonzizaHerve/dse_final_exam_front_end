const twoDigits = (n) => String(n).padStart(2, '0')

export function dayKey(value) {
  const date = new Date(value)
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`
}

export const fmtDateTime = (value) =>
  new Date(value).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
