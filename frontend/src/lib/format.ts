const LOCALE = 'pt-BR'
const MINUS = '−'

function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
    .format(value)
    .replace('-', MINUS)
}

export function formatKcal(value: number): string {
  return `${formatNumber(value, 0)} kcal`
}

export function formatSigned(value: number, decimals = 0, unit = ''): string {
  const sign = value > 0 ? '+' : ''
  const text = `${sign}${formatNumber(value, decimals)}`
  return unit ? `${text} ${unit}` : text
}

export function formatPercent(value: number, decimals = 0): string {
  return `${formatNumber(value, decimals)}%`
}

export function formatDateLong(iso: string): string {
  return new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }).format(
    parseIsoDate(iso),
  )
}

export function formatDateShort(iso: string): string {
  const date = parseIsoDate(iso)
  const month = new Intl.DateTimeFormat(LOCALE, { month: 'short' }).format(date).replace('.', '')
  return `${date.getDate()} ${month} ${date.getFullYear()}`
}

export function formatMonthYear(iso: string): string {
  const text = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' }).format(
    parseIsoDate(iso),
  )
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}min`
  if (rest === 0) return `${hours}h`
  return `${hours}h ${rest}min`
}

/** Aliases usados por componentes extraídos durante a modularização. */
export function formatMonthYearOf(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(date)
}
export function formatMonthAbbrev(month: string): string {
  const [year, m] = month.split('-').map(Number)
  return new Intl.DateTimeFormat('pt-BR', {month: 'short'}).format(new Date(year, m - 1, 1))
}
export function formatDayMonth(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {day: '2-digit', month: '2-digit', timeZone: 'UTC'}).format(new Date(date+'T12:00:00Z'))
}
export function formatWeekday(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {weekday: 'short', timeZone: 'UTC'}).format(new Date(date+'T12:00:00Z'))
}
export function formatWeekRange(start: Date): string {
  const end = new Date(start)
  end.setDate(end.getDate() + 6)
  const fmt = (d: Date) => new Intl.DateTimeFormat('pt-BR', {day: '2-digit', month: '2-digit'}).format(d)
  return `${fmt(start)} – ${fmt(end)}`
}
export function formatTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso.slice(0, 5)
  return new Intl.DateTimeFormat('pt-BR', {hour: '2-digit', minute: '2-digit'}).format(date)
}
