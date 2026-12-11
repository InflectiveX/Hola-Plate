import type { LoaderFunctionArgs } from 'react-router'

import { menuFiltersSchema } from '@hola/shared'

import { sessionQuery } from '@/lib/auth/sessionQuery'
import { categoriesQuery, menuAccessQuery, menuItemsQuery } from '@/lib/menu/menuQueries'
import { queryClient } from '@/lib/queryClient'

/** Starts loading the menu before the page renders. Failures are shown by the page itself. */
export async function loadMenu({ request }: LoaderFunctionArgs) {
  const user = await queryClient.ensureQueryData(sessionQuery).catch(() => null)
  if (!user?.restaurantId) return null

  const params = new URL(request.url).searchParams
  const filters = menuFiltersSchema.parse(Object.fromEntries(params))
  await Promise.allSettled([
    queryClient.prefetchQuery(menuAccessQuery),
    queryClient.prefetchQuery(categoriesQuery),
    queryClient.prefetchQuery(menuItemsQuery(filters))
  ])
  return null
}
