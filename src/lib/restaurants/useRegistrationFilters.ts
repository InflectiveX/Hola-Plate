import { useSearchParams } from 'react-router'

import { type RegistrationFilters, registrationFiltersSchema } from '@hola/shared'

import type { FilterValues } from '@/types/table'

const DEFAULTS = registrationFiltersSchema.parse({})

/** Filters and paging live in the URL, so a reload or shared link keeps them. */
export function useRegistrationFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = registrationFiltersSchema.parse(Object.fromEntries(searchParams))

  const update = (changes: Partial<Record<keyof RegistrationFilters, string | number>>) => {
    const next = registrationFiltersSchema.parse({ ...filters, ...changes })
    const entries = Object.entries(next)
      .filter(([key, value]) => value !== DEFAULTS[key as keyof RegistrationFilters])
      .map(([key, value]) => [key, String(value)])
    // Replace, so each keystroke pause does not add a step to the back button.
    setSearchParams(new URLSearchParams(entries), { replace: true })
  }

  const values: FilterValues = {
    search: filters.search,
    status: filters.status,
    product: filters.product
  }
  const activeCount = Object.entries(values).filter(
    ([key, value]) => value !== DEFAULTS[key as keyof RegistrationFilters]
  ).length

  return {
    filters,
    values,
    activeCount,
    changeFilter: (key: string, value: string) => update({ [key]: value, page: 1 }),
    resetFilters: () => update({ ...DEFAULTS, pageSize: filters.pageSize }),
    setPage: (page: number) => update({ page }),
    setPageSize: (pageSize: number) => update({ pageSize, page: 1 })
  }
}
