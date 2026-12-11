import { type ComponentType, lazy, type ReactNode, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router'

import { ROLES } from '@hola/shared'

import { RequireRole } from '@/app/guards/RequireRole'
import { LandingRoute } from '@/app/LandingRoute'
import { PageErrorState, PageSkeleton } from '@/components/shared'
import { MANAGER_ROLES, STAFF_ROLES } from '@/lib/auth/roleRoutes'
import { ROUTES } from '@/lib/constants/routes'
import { loadMenu } from '@/lib/menu/loadMenu'
import { loadPublicMenu } from '@/lib/publicMenu/publicMenuQueries'
import { loadRegistrations } from '@/lib/restaurants/loadRegistrations'

function lazyElement(load: () => Promise<{ default: ComponentType }>): ReactNode {
  const Page = lazy(load)

  return (
    <Suspense fallback={<PageSkeleton />}>
      <Page />
    </Suspense>
  )
}

function lazyPage(path: string, load: () => Promise<{ default: ComponentType }>) {
  return { path, errorElement: <PageErrorState />, element: lazyElement(load) }
}

export const router = createBrowserRouter([
  { path: ROUTES.HOME, element: <LandingRoute />, errorElement: <PageErrorState /> },
  lazyPage(ROUTES.CONTACT, () => import('@/pages/contact/ContactPage')),
  lazyPage(ROUTES.PORTALS, () => import('@/pages/auth/PortalSelectPage')),
  lazyPage(ROUTES.CUSTOMER_LOGIN, () => import('@/pages/auth/CustomerLoginPage')),
  lazyPage(ROUTES.STAFF_LOGIN, () => import('@/pages/auth/StaffLoginPage')),
  lazyPage(ROUTES.ADMIN_LOGIN, () => import('@/pages/auth/AdminLoginPage')),
  lazyPage(ROUTES.REGISTER, () => import('@/pages/auth/RegisterRestaurantPage')),
  lazyPage(ROUTES.FORGOT_PASSWORD, () => import('@/pages/auth/ForgotPasswordPage')),
  lazyPage(ROUTES.RESET_PASSWORD, () => import('@/pages/auth/ResetPasswordPage')),
  {
    path: ROUTES.ADMIN_REGISTRATIONS,
    loader: loadRegistrations,
    hydrateFallbackElement: <PageSkeleton />,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={[ROLES.PLATFORM_ADMIN]} loginPath={ROUTES.ADMIN_LOGIN}>
        {lazyElement(() => import('@/pages/admin/RegistrationsPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.DASHBOARD,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={STAFF_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/dashboard/DashboardPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.MENU,
    loader: loadMenu,
    hydrateFallbackElement: <PageSkeleton />,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={STAFF_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/menu/MenuPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.PUBLIC_SETTINGS,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={MANAGER_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/publicMenu/PublicSettingsPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.QR_CODES,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={MANAGER_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/publicMenu/QrCodesPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.TABLES,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={STAFF_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/service/TablesPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.ORDERS,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={STAFF_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/service/OrdersPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.KITCHEN,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={STAFF_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/service/KitchenPage'))}
      </RequireRole>
    )
  },
  {
    path: ROUTES.ANALYTICS,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={MANAGER_ROLES} loginPath={ROUTES.STAFF_LOGIN}>
        {lazyElement(() => import('@/pages/service/AnalyticsPage'))}
      </RequireRole>
    )
  },
  lazyPage(ROUTES.TABLE_ORDER, () => import('@/pages/publicMenu/TableOrderPage')),
  ...[ROUTES.PUBLIC_MENU, ROUTES.PUBLIC_DISH].map(path => ({
    path,
    loader: loadPublicMenu,
    hydrateFallbackElement: <PageSkeleton />,
    errorElement: <PageErrorState />,
    element: lazyElement(() => import('@/pages/publicMenu/PublicMenuPage'))
  })),
  {
    path: ROUTES.ACCOUNT,
    errorElement: <PageErrorState />,
    element: (
      <RequireRole roles={[ROLES.CUSTOMER]} loginPath={ROUTES.CUSTOMER_LOGIN}>
        {lazyElement(() => import('@/pages/customer/AccountPage'))}
      </RequireRole>
    )
  },
  { path: '*', element: <Navigate to={ROUTES.HOME} replace /> }
])
