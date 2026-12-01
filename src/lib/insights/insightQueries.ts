import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { STALE_TIME } from '@/lib/constants/query'
import { getAnalytics, getFavourites, getVisits, updateFavourite } from '@/lib/http/client/insights'
import { insightKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

export const visitsQuery = queryOptions({
  queryKey: insightKeys.visits(),
  queryFn: getVisits,
  staleTime: STALE_TIME.REALTIME
})

export const favouritesQuery = queryOptions({
  queryKey: insightKeys.favourites(),
  queryFn: getFavourites,
  staleTime: STALE_TIME.REALTIME
})

export const analyticsQuery = (days: number) =>
  queryOptions({
    queryKey: insightKeys.summary(days),
    queryFn: () => getAnalytics(days),
    staleTime: STALE_TIME.REALTIME
  })

export function useSetFavourite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateFavourite,
    onSuccess: (_result, { isSaved }) => {
      toast.success(isSaved ? 'Saved to favourites' : 'Removed from favourites')
      return queryClient.invalidateQueries({ queryKey: insightKeys.favourites() })
    },
    onError: error => {
      toast.error(getErrorMessage(error))
    }
  })
}
