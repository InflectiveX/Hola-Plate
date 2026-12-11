import type { TableStatus } from '@hola/shared'
import { ORDER_STATUS, type OrderStatus, type Role, ROLES, TABLE_STATUS } from '@hola/shared'

interface StatusLook {
  label: string
  badge: string
  tint: string
}

const WAITING = { badge: 'bg-accent/15 text-foreground', tint: 'from-accent/25' }
const GOOD = { badge: 'bg-success/15 text-success', tint: 'from-success/20' }
const QUIET = { badge: 'bg-muted text-muted-foreground', tint: 'from-muted' }
const ALERT = { badge: 'bg-destructive/10 text-destructive', tint: 'from-destructive/15' }

export const ORDER_STATUS_INFO: Record<OrderStatus, StatusLook> = {
  [ORDER_STATUS.PLACED]: { label: 'New', ...WAITING },
  [ORDER_STATUS.ACCEPTED]: { label: 'Accepted', ...WAITING },
  [ORDER_STATUS.PREPARING]: { label: 'Preparing', ...ALERT },
  [ORDER_STATUS.READY]: { label: 'Ready', ...GOOD },
  [ORDER_STATUS.SERVED]: { label: 'Served', ...GOOD },
  [ORDER_STATUS.PAID]: { label: 'Paid', ...QUIET },
  [ORDER_STATUS.CANCELLED]: { label: 'Cancelled', ...QUIET }
}

export const TABLE_STATUS_INFO: Record<TableStatus, StatusLook> = {
  [TABLE_STATUS.AVAILABLE]: { label: 'Available', ...GOOD },
  [TABLE_STATUS.OCCUPIED]: { label: 'Occupied', ...ALERT },
  [TABLE_STATUS.CLEANING]: { label: 'Needs cleaning', ...WAITING }
}

export interface OrderMove {
  to: OrderStatus
  label: string
  roles: readonly Role[]
}

const { OWNER, MANAGER, RECEPTIONIST, CHEF, WAITER, CASHIER } = ROLES
const ACCEPT = [OWNER, MANAGER, RECEPTIONIST, WAITER]
const CANCEL = [OWNER, MANAGER, RECEPTIONIST]
const COOK = [MANAGER, CHEF]
const SERVE = [MANAGER, WAITER]

/** The API's order state machine, used to offer only legal moves. */
export const ORDER_MOVES: Record<OrderStatus, readonly OrderMove[]> = {
  [ORDER_STATUS.PLACED]: [
    { to: ORDER_STATUS.ACCEPTED, label: 'Accept', roles: ACCEPT },
    { to: ORDER_STATUS.CANCELLED, label: 'Cancel order', roles: CANCEL }
  ],
  [ORDER_STATUS.ACCEPTED]: [
    { to: ORDER_STATUS.PREPARING, label: 'Start preparing', roles: COOK },
    { to: ORDER_STATUS.CANCELLED, label: 'Cancel order', roles: CANCEL }
  ],
  [ORDER_STATUS.PREPARING]: [{ to: ORDER_STATUS.READY, label: 'Mark ready', roles: COOK }],
  [ORDER_STATUS.READY]: [{ to: ORDER_STATUS.SERVED, label: 'Mark served', roles: SERVE }],
  [ORDER_STATUS.SERVED]: [],
  [ORDER_STATUS.PAID]: [],
  [ORDER_STATUS.CANCELLED]: []
}

export const TABLE_ROLES = {
  manage: [OWNER, MANAGER] as readonly Role[],
  seat: [OWNER, MANAGER, RECEPTIONIST, WAITER, CASHIER] as readonly Role[],
  order: [OWNER, MANAGER, RECEPTIONIST, WAITER] as readonly Role[],
  pay: [OWNER, MANAGER, CASHIER] as readonly Role[],
  discount: [OWNER, MANAGER] as readonly Role[]
}

export const POLL_MS = 5000
