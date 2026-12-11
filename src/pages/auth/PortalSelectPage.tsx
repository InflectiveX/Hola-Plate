import { useState } from 'react'

import { AuthHeading } from '@/components/molecules/auth'
import { PortalPicker } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'
import { ROUTES } from '@/lib/constants/routes'
import type { PortalKey } from '@/types/auth'

export default function PortalSelectPage() {
  const [activePortal, setActivePortal] = useState<PortalKey>('customer')

  return (
    <AuthLayout portal={activePortal} backTo={ROUTES.HOME} backLabel='Back to website'>
      <AuthHeading
        eyebrow='Choose your portal'
        title='Where are you signing in?'
        subtitle='Each portal is built for one kind of person.'
      />
      <PortalPicker activePortal={activePortal} onPreview={setActivePortal} />
    </AuthLayout>
  )
}
