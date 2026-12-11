import { lazy, Suspense, useState } from 'react'
import { useNavigate } from 'react-router'

import { LandingPage } from '@/app/pages/LandingPage'
import type { Portal } from '@/app/types'
import { ROUTES } from '@/lib/constants/routes'

const BurgerDemoDialog = lazy(() => import('@/components/organisms/landing/BurgerDemoDialog'))

/** Where each landing-page button goes. AR opens the demo here, so it never navigates. */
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
  const [isDemoOpen, setDemoOpen] = useState(false)

  const handlePortal = (portal: Portal) =>
    portal === 'ar' ? setDemoOpen(true) : navigate(PORTAL_PATH[portal])

  return (
    <>
      <LandingPage onPortal={handlePortal} />
      {isDemoOpen && (
        <Suspense fallback={null}>
          <BurgerDemoDialog onClose={() => setDemoOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
