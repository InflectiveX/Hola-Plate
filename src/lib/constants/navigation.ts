import {
  Armchair,
  ChartColumn,
  ChefHat,
  ClipboardCheck,
  Globe,
  LayoutDashboard,
  QrCode,
  ReceiptText,
  UserRound,
  UtensilsCrossed
} from 'lucide-react'

import { type Role, ROLES } from '@hola/shared'

import { ROUTES } from '@/lib/constants/routes'
import type { NavLinkItem } from '@/types/navigation'

const STAFF_LINKS: readonly NavLinkItem[] = [
  { label: 'Overview', path: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Menu', path: ROUTES.MENU, icon: UtensilsCrossed }
]

const TABLES: NavLinkItem = {
  label: 'Tables',
  path: ROUTES.TABLES,
  icon: Armchair,
  needsTables: true
}
const ORDERS: NavLinkItem = {
  label: 'Orders',
  path: ROUTES.ORDERS,
  icon: ReceiptText,
  needsTables: true
}
const KITCHEN: NavLinkItem = {
  label: 'Kitchen',
  path: ROUTES.KITCHEN,
  icon: ChefHat,
  needsTables: true
}

const MANAGER_LINKS: readonly NavLinkItem[] = [
  ...STAFF_LINKS,
  { label: 'Public menu', path: ROUTES.PUBLIC_SETTINGS, icon: Globe },
  { label: 'QR codes', path: ROUTES.QR_CODES, icon: QrCode },
  TABLES,
  ORDERS,
  KITCHEN,
  { label: 'Analytics', path: ROUTES.ANALYTICS, icon: ChartColumn }
]

/** Only pages that exist. Add a link here when its page is built. */
export const NAV_LINKS: Record<Role, readonly NavLinkItem[]> = {
  [ROLES.PLATFORM_ADMIN]: [
    { label: 'Registrations', path: ROUTES.ADMIN_REGISTRATIONS, icon: ClipboardCheck }
  ],
  [ROLES.OWNER]: MANAGER_LINKS,
  [ROLES.MANAGER]: MANAGER_LINKS,
  [ROLES.RECEPTIONIST]: [...STAFF_LINKS, TABLES, ORDERS],
  [ROLES.CHEF]: [...STAFF_LINKS, KITCHEN, ORDERS],
  [ROLES.WAITER]: [...STAFF_LINKS, TABLES, ORDERS],
  [ROLES.CASHIER]: [...STAFF_LINKS, TABLES, ORDERS],
  [ROLES.CUSTOMER]: [{ label: 'My account', path: ROUTES.ACCOUNT, icon: UserRound }],
  [ROLES.GUEST]: []
}
