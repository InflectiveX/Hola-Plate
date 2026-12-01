import { type ComponentType, lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'

import { LandingRoute } from '@/app/LandingRoute'
import { PageErrorState, PageSkeleton } from '@/components/shared'
import { ROUTES } from '@/lib/constants/routes'

function lazyPage(path: string, load: () => Promise<{ default: ComponentType }>) {
  const Page = lazy(load)

  return {
    path,
    errorElement: <PageErrorState />,
    element: (
      <Suspense fallback={<PageSkeleton />}>
        <Page />
      </Suspense>
    )
  }
}

export const router = createBrowserRouter([
  { path: ROUTES.HOME, element: <LandingRoute />, errorElement: <PageErrorState /> },
  lazyPage(ROUTES.PORTALS, () => import('@/pages/auth/PortalSelectPage')),
  lazyPage(ROUTES.CUSTOMER_LOGIN, () => import('@/pages/auth/CustomerLoginPage')),
  lazyPage(ROUTES.STAFF_LOGIN, () => import('@/pages/auth/StaffLoginPage')),
  lazyPage(ROUTES.ADMIN_LOGIN, () => import('@/pages/auth/AdminLoginPage')),
  lazyPage(ROUTES.REGISTER, () => import('@/pages/auth/RegisterRestaurantPage')),
  lazyPage(ROUTES.FORGOT_PASSWORD, () => import('@/pages/auth/ForgotPasswordPage')),
  { path: '*', element: <Navigate to={ROUTES.HOME} replace /> }
])
