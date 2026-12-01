import { AuthHeading } from '@/components/molecules/auth'
import { CustomerAccessTabs } from '@/components/organisms/auth'
import { AuthLayout } from '@/layouts/AuthLayout'
import { PORTALS } from '@/lib/constants/portals'

const { label, title, subtitle } = PORTALS.customer

export default function CustomerLoginPage() {
  return (
    <AuthLayout portal='customer'>
      <AuthHeading eyebrow={label} title={title} subtitle={subtitle} />
      <CustomerAccessTabs />
    </AuthLayout>
  )
}
