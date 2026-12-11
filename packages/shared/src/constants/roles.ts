export const ROLES = {
  PLATFORM_ADMIN: 'PLATFORM_ADMIN',
  OWNER: 'OWNER',
  MANAGER: 'MANAGER',
  RECEPTIONIST: 'RECEPTIONIST',
  CHEF: 'CHEF',
  WAITER: 'WAITER',
  CASHIER: 'CASHIER',
  CUSTOMER: 'CUSTOMER',
  GUEST: 'GUEST'
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]

export const ROLE_KEYS = Object.values(ROLES) as [Role, ...Role[]]
