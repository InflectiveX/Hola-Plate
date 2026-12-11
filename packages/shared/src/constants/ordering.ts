export const ORDER_STATUS = {
  PLACED: 'PLACED',
  ACCEPTED: 'ACCEPTED',
  PREPARING: 'PREPARING',
  READY: 'READY',
  SERVED: 'SERVED',
  PAID: 'PAID',
  CANCELLED: 'CANCELLED'
} as const

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

export const ORDER_STATUS_KEYS = Object.values(ORDER_STATUS) as [OrderStatus, ...OrderStatus[]]

export const TABLE_STATUS = {
  AVAILABLE: 'AVAILABLE',
  OCCUPIED: 'OCCUPIED',
  CLEANING: 'CLEANING'
} as const

export type TableStatus = (typeof TABLE_STATUS)[keyof typeof TABLE_STATUS]

export const TABLE_STATUS_KEYS = Object.values(TABLE_STATUS) as [TableStatus, ...TableStatus[]]

export const PAYMENT_METHODS = ['CASH', 'CARD'] as const
