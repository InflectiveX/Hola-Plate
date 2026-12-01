const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { month: 'short', day: 'numeric' })

/** "10 Jun". Returns an empty string for an unreadable date. */
export function formatDate(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : DATE_FORMAT.format(date)
}

const TIME_FORMAT = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })

/** "14:05". Returns an empty string for an unreadable date. */
export function formatTime(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : TIME_FORMAT.format(date)
}

export function minutesSince(value: string, now = Date.now()): number {
  return Math.max(0, Math.floor((now - new Date(value).getTime()) / 60_000))
}
