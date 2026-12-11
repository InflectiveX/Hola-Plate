import { AccountContainer } from '@/components/organisms/account'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function AccountPage() {
  return (
    <DashboardLayout title='Your account' subtitle='Your visits and favourite dishes.'>
      <AccountContainer />
    </DashboardLayout>
  )
}
