import type { LoaderFunctionArgs } from 'react-router'

import { registrationFiltersSchema, ROLES } from '@hola/shared'

import { sessionQuery } from '@/lib/auth/sessionQuery'
import { queryClient } from '@/lib/queryClient'
import { registrationListQuery } from '@/lib/restaurants/restaurantQueries'

/** Starts loading the list before the page renders. Failures are shown by the page itself. */
export async function loadRegistrations({ request }: LoaderFunctionArgs) {
  const user = await queryClient.ensureQueryData(sessionQuery).catch(() => null)
  if (user?.role !== ROLES.PLATFORM_ADMIN) return null

  const params = new URL(request.url).searchParams
  const filters = registrationFiltersSchema.parse(Object.fromEntries(params))
  await queryClient.prefetchQuery(registrationListQuery(filters))
  return null
}
