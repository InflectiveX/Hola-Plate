import { ROLES } from '@hola/shared'

import { OwnerStatusContainer } from '@/components/organisms/dashboard/OwnerStatusContainer'
import { useSession } from '@/lib/auth/sessionQuery'

export function StaffHome() {
  const { data: user } = useSession()

  if (user?.role === ROLES.OWNER) return <OwnerStatusContainer />

  return (
    <p className='rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground'>
      The screens for your role are being built and will appear here.
    </p>
  )
}
