export const RESTAURANT_STATUS = {
  PENDING_APPROVAL: 'PENDING_APPROVAL',
  ACTIVE: 'ACTIVE',
  REJECTED: 'REJECTED',
  SUSPENDED: 'SUSPENDED'
} as const

export type RestaurantStatus = (typeof RESTAURANT_STATUS)[keyof typeof RESTAURANT_STATUS]

export const RESTAURANT_STATUS_KEYS = Object.values(RESTAURANT_STATUS) as [
  RestaurantStatus,
  ...RestaurantStatus[]
]
