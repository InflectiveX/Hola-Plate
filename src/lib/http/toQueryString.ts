/** Builds a query string, leaving out empty filters. */
export function toQueryString(values: Record<string, string | number>): string {
  const entries = Object.entries(values)
    .filter(([, value]) => value !== '')
    .map(([key, value]) => [key, String(value)])

  return new URLSearchParams(entries).toString()
}
