import { ORDER_STATUS_KEYS, type OrderStatus } from '@hola/shared'

import { ORDER_STATUS_INFO } from '@/lib/constants/ordering'

export const PAYMENT_METHODS = [
  { value: 'CASH', label: 'Paid in cash' },
  { value: 'CARD', label: 'Paid by card' }
] as const

/** Props for a StatusPill, per order status. */
export const ORDER_STATUS_INFO_KEYS = Object.fromEntries(
  ORDER_STATUS_KEYS.map(status => [
    status,
    { label: ORDER_STATUS_INFO[status].label, className: ORDER_STATUS_INFO[status].badge }
  ])
) as Record<OrderStatus, { label: string; className: string }>
