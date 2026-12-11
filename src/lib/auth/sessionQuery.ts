import { queryOptions, useQuery } from '@tanstack/react-query'

import { STALE_TIME } from '@/lib/constants/query'
import { getSession } from '@/lib/http/client/auth'
import { authKeys } from '@/lib/http/queryKeys'

export const sessionQuery = queryOptions({
  queryKey: authKeys.session(),
  queryFn: getSession,
  staleTime: STALE_TIME.DEFAULT
})

export function useSession() {
  return useQuery(sessionQuery)
}
