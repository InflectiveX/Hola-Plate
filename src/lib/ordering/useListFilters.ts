import { type OrderFilters, orderFiltersSchema, type TableFilters } from '@hola/shared'
import { tableFiltersSchema } from '@hola/shared'

import { useUrlFilters } from '@/lib/hooks/useUrlFilters'

export const useTableFilters = () =>
  useUrlFilters<TableFilters>(tableFiltersSchema, ['search', 'status'])

export const useOrderFilters = () =>
  useUrlFilters<OrderFilters>(orderFiltersSchema, ['status', 'table'])
