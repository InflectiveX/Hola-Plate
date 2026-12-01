import { ORDER_STATUS, type OrderDto, type Role } from '@hola/shared'

import { ORDER_MOVES } from '@/lib/constants/ordering'
import { updateOrderStatus } from '@/lib/http/client/ordering'
import { useOrderingMutation } from '@/lib/ordering/orderingQueries'
import type { RowAction } from '@/types/table'

export function useOrderActions(role: Role | undefined) {
  const move = useOrderingMutation(updateOrderStatus, 'Order updated')

  return (order: OrderDto): RowAction[] =>
    ORDER_MOVES[order.status]
      .filter(option => role && option.roles.includes(role))
      .map(option => ({
        label: option.label,
        onSelect: () => move.mutate({ id: order.id, status: option.to }),
        isDestructive: option.to === ORDER_STATUS.CANCELLED
      }))
}
