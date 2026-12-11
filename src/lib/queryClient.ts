import { QueryClient } from '@tanstack/react-query'

import { STALE_TIME } from '@/lib/constants/query'

/** Shared by the React tree and by route loaders. */
export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: STALE_TIME.DEFAULT, retry: 1 } }
})
