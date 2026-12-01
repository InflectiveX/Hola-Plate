import { type MenuFilters, menuFiltersSchema } from '@hola/shared'

import { useUrlFilters } from '@/lib/hooks/useUrlFilters'

export function useMenuFilters() {
  return useUrlFilters<MenuFilters>(menuFiltersSchema, ['search', 'categoryId', 'status'])
}
