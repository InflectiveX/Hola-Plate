import { Navigate } from 'react-router'
import type { ReactNode } from 'react'

import type { Role } from '@hola/shared'

import { PageErrorState, PageSkeleton } from '@/components/shared'
import { ROLE_INFO } from '@/lib/auth/roleRoutes'
import { useSession } from '@/lib/auth/sessionQuery'

interface RequireRoleProps {
  roles: readonly Role[]
  loginPath: string
  children: ReactNode
}

/** User experience only: the API makes the real permission check. */
export function RequireRole({ roles, loginPath, children }: RequireRoleProps) {
  const { data: user, isPending, isError } = useSession()

  if (isPending) return <PageSkeleton />
  if (isError) return <PageErrorState />
  if (!user) return <Navigate to={loginPath} replace />
  if (!roles.includes(user.role)) return <Navigate to={ROLE_INFO[user.role].home} replace />

  return children
}
