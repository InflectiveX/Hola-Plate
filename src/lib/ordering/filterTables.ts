import type { DiningTableDto, TableFilters } from '@hola/shared'

/** Restaurants have few tables, so the whole list is filtered and paged in the browser. */
export function filterTables(tables: readonly DiningTableDto[], filters: TableFilters) {
  const needle = (filters.search ?? '').toLowerCase()
  const matches = tables.filter(
    table =>
      (!filters.status || table.status === filters.status) &&
      `table ${table.number} ${table.area}`.toLowerCase().includes(needle)
  )
  const start = ((filters.page ?? 1) - 1) * (filters.pageSize ?? matches.length)

  return {
    rows: matches.slice(start, start + (filters.pageSize ?? matches.length)),
    total: matches.length
  }
}
