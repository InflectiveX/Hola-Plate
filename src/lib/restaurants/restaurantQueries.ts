import { keepPreviousData, queryOptions } from '@tanstack/react-query'

import type { RegistrationFilters } from '@hola/shared'

import { STALE_TIME } from '@/lib/constants/query'
import { getOwnRegistration, getRegistrations } from '@/lib/http/client/restaurants'
import { restaurantKeys } from '@/lib/http/queryKeys'

export const registrationListQuery = (filters: RegistrationFilters) =>
  queryOptions({
    queryKey: restaurantKeys.list(filters),
    queryFn: () => getRegistrations(filters),
    staleTime: STALE_TIME.REALTIME,
    placeholderData: keepPreviousData
  })

export const ownRegistrationQuery = queryOptions({
  queryKey: restaurantKeys.own(),
  queryFn: getOwnRegistration,
  staleTime: STALE_TIME.REALTIME
})
