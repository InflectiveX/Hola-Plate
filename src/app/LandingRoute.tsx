import { useNavigate } from 'react-router'

import { LandingPage } from '@/app/pages/LandingPage'
import type { Portal } from '@/app/types'
import { ROUTES } from '@/lib/constants/routes'

/** Where each landing-page button goes. AR returns home until the public menu is built. */
const PORTAL_PATH: Record<Portal, string> = {
  landing: ROUTES.HOME,
  auth: ROUTES.PORTALS,
  ar: ROUTES.HOME,
  aib: ROUTES.STAFF_LOGIN,
  rms: ROUTES.STAFF_LOGIN,
  customer: ROUTES.CUSTOMER_LOGIN,
  admin: ROUTES.ADMIN_LOGIN,
  contact: ROUTES.CONTACT
}

export function LandingRoute() {
  const navigate = useNavigate()

  return <LandingPage onPortal={portal => navigate(PORTAL_PATH[portal])} />
}
