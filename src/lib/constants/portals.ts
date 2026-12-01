import { ChefHat, ShieldCheck, UtensilsCrossed } from 'lucide-react'

import { ROUTES } from '@/lib/constants/routes'
import type { PortalContent, PortalKey } from '@/types/auth'

export const PORTALS: Record<PortalKey, PortalContent> = {
  customer: {
    path: ROUTES.CUSTOMER_LOGIN,
    label: 'Diners',
    action: 'Sign in as a diner',
    summary: 'Keep your visits and favourite dishes in one account.',
    icon: UtensilsCrossed,
    title: 'Welcome to the table',
    subtitle: 'One account for every HoloPlate restaurant.'
  },
  staff: {
    path: ROUTES.STAFF_LOGIN,
    label: 'Restaurant team',
    action: 'Sign in to your restaurant',
    summary: 'Owners, managers, kitchen, floor and cash desk.',
    icon: ChefHat,
    title: 'Back of house',
    subtitle: 'Sign in with the email your restaurant invited.'
  },
  admin: {
    path: ROUTES.ADMIN_LOGIN,
    label: 'Platform admin',
    action: 'Open the admin console',
    summary: 'HoloPlate staff only.',
    icon: ShieldCheck,
    title: 'Platform console',
    subtitle: 'Restricted to HoloPlate staff.'
  }
}

export const PORTAL_ORDER: readonly PortalKey[] = ['customer', 'staff', 'admin']
