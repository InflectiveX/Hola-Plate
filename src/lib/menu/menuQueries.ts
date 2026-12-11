import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import type { MenuFilters } from '@hola/shared'

import { STALE_TIME } from '@/lib/constants/query'
import { getCategories, getMenuAccess, getMenuItems } from '@/lib/http/client/menu'
import { menuKeys } from '@/lib/http/queryKeys'

export const menuAccessQuery = queryOptions({
  queryKey: menuKeys.access(),
  queryFn: getMenuAccess,
  staleTime: STALE_TIME.DEFAULT
})

export const categoriesQuery = queryOptions({
  queryKey: menuKeys.categories(),
  queryFn: getCategories,
  staleTime: STALE_TIME.DEFAULT
})

export const menuItemsQuery = (filters: MenuFilters) =>
  queryOptions({
    queryKey: menuKeys.list(filters),
    queryFn: () => getMenuItems(filters),
    staleTime: STALE_TIME.REALTIME,
    placeholderData: keepPreviousData
  })
