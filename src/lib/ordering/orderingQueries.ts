import { keepPreviousData, queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import type { OrderFilters } from '@hola/shared'

import { POLL_MS } from '@/lib/constants/ordering'
import { STALE_TIME } from '@/lib/constants/query'
import { getBill, getOrders, getTables } from '@/lib/http/client/ordering'
import { orderingKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

// Live screens poll. A WebSocket can replace this without touching the screens.
const live = { staleTime: STALE_TIME.REALTIME, refetchInterval: POLL_MS }

export const tablesQuery = queryOptions({
  queryKey: orderingKeys.tables(),
  queryFn: getTables,
  ...live
})

export const ordersQuery = (filters: Omit<OrderFilters, 'status'> & { status: string }) =>
  queryOptions({
    queryKey: orderingKeys.orderList(filters),
    queryFn: () => getOrders(filters),
    placeholderData: keepPreviousData,
    ...live
  })

export const billQuery = (tableId: string) =>
  queryOptions({ queryKey: orderingKeys.bill(tableId), queryFn: () => getBill(tableId), ...live })

/** A change to tables or orders: refreshes the screens and reports failures. */
export function useOrderingMutation<Input>(
  mutationFn: (input: Input) => Promise<unknown>,
  successMessage: string
) {
  const queryClient = useQueryClient()
  const refresh = () => queryClient.invalidateQueries({ queryKey: orderingKeys.all })

  return useMutation({
    mutationFn,
    onSuccess: () => {
      toast.success(successMessage)
      return refresh()
    },
    onError: error => {
      toast.error(getErrorMessage(error))
      return refresh()
    }
  })
}
