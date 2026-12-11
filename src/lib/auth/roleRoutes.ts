import { type Role, ROLES } from '@hola/shared'

import { ROUTES } from '@/lib/constants/routes'

interface RoleInfo {
  label: string
  home: string
}

export const ROLE_INFO: Record<Role, RoleInfo> = {
  [ROLES.PLATFORM_ADMIN]: { label: 'Platform admin', home: ROUTES.ADMIN_REGISTRATIONS },
  [ROLES.OWNER]: { label: 'Owner', home: ROUTES.DASHBOARD },
  [ROLES.MANAGER]: { label: 'Manager', home: ROUTES.DASHBOARD },
  [ROLES.RECEPTIONIST]: { label: 'Receptionist', home: ROUTES.DASHBOARD },
  [ROLES.CHEF]: { label: 'Chef', home: ROUTES.DASHBOARD },
  [ROLES.WAITER]: { label: 'Waiter', home: ROUTES.DASHBOARD },
  [ROLES.CASHIER]: { label: 'Cashier', home: ROUTES.DASHBOARD },
  [ROLES.CUSTOMER]: { label: 'Diner', home: ROUTES.ACCOUNT },
  [ROLES.GUEST]: { label: 'Guest', home: ROUTES.HOME }
}

export const STAFF_ROLES: readonly Role[] = [
  ROLES.OWNER,
  ROLES.MANAGER,
  ROLES.RECEPTIONIST,
  ROLES.CHEF,
  ROLES.WAITER,
  ROLES.CASHIER
]

export const MANAGER_ROLES: readonly Role[] = [ROLES.OWNER, ROLES.MANAGER]
