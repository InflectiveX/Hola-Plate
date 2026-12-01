import { AuthHeading } from '@/components/molecules/auth'
import { SignInForm } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PORTALS } from '@/lib/constants/portals'

const { label, title, subtitle } = PORTALS.admin

export default function AdminLoginPage() {
  return (
    <AuthLayout portal='admin'>
      <AuthHeading eyebrow={label} title={title} subtitle={subtitle} />
      <SignInForm portal='admin' />
    </AuthLayout>
  )
}
