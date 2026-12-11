import { useSearchParams } from 'react-router'
import type { z } from 'zod'

import type { FilterValues } from '@/types/table'

interface ListFilters {
  page?: number
  pageSize?: number
}

/**
 * Filters and paging for any list, kept in the URL so a reload or shared link keeps them.
 * `filterKeys` are the filters shown in the panel.
 */
export function useUrlFilters<Filters extends ListFilters>(
  schema: z.ZodType<Filters>,
  filterKeys: readonly (keyof Filters & string)[]
) {
  const [searchParams, setSearchParams] = useSearchParams()
  const defaults = schema.parse({})
  const filters = schema.parse(Object.fromEntries(searchParams))

  const update = (changes: object) => {
    const next = schema.parse({ ...filters, ...changes })
    const entries = Object.entries(next)
      .filter(([key, value]) => value !== defaults[key])
      .map(([key, value]) => [key, String(value)])
    // Replace, so each pause in typing does not add a step to the back button.
    setSearchParams(new URLSearchParams(entries), { replace: true })
  }

  const values: FilterValues = Object.fromEntries(
    filterKeys.map(key => [key, String(filters[key])])
  )
  const activeCount = filterKeys.filter(key => filters[key] !== defaults[key]).length

  return {
    filters,
    values,
    activeCount,
    changeFilter: (key: string, value: string) => update({ [key]: value, page: 1 }),
    resetFilters: () => update({ ...defaults, pageSize: filters.pageSize }),
    setPage: (page: number) => update({ page }),
    setPageSize: (pageSize: number) => update({ pageSize, page: 1 })
  }
}
