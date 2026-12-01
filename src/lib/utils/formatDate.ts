const DATE_FORMAT = new Intl.DateTimeFormat('en-GB', { month: 'short', day: 'numeric' })

/** "10 Jun". Returns an empty string for an unreadable date. */
export function formatDate(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : DATE_FORMAT.format(date)
}
