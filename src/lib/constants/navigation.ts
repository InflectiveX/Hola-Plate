import { ClipboardCheck, LayoutDashboard, UserRound, UtensilsCrossed } from 'lucide-react'

import { type Role, ROLES } from '@hola/shared'

import { ROUTES } from '@/lib/constants/routes'
import type { NavLinkItem } from '@/types/navigation'

const STAFF_LINKS: readonly NavLinkItem[] = [
  { label: 'Overview', path: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Menu', path: ROUTES.MENU, icon: UtensilsCrossed }
]

/** Only pages that exist. Add a link here when its page is built. */
export const NAV_LINKS: Record<Role, readonly NavLinkItem[]> = {
  [ROLES.PLATFORM_ADMIN]: [
    { label: 'Registrations', path: ROUTES.ADMIN_REGISTRATIONS, icon: ClipboardCheck }
  ],
  [ROLES.OWNER]: STAFF_LINKS,
  [ROLES.MANAGER]: STAFF_LINKS,
  [ROLES.RECEPTIONIST]: STAFF_LINKS,
  [ROLES.CHEF]: STAFF_LINKS,
  [ROLES.WAITER]: STAFF_LINKS,
  [ROLES.CASHIER]: STAFF_LINKS,
  [ROLES.CUSTOMER]: [{ label: 'My account', path: ROUTES.ACCOUNT, icon: UserRound }],
  [ROLES.GUEST]: []
}
