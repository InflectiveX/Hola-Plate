import { PublicSettingsContainer } from '@/components/organisms/publicMenu'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function PublicSettingsPage() {
  return (
    <DashboardLayout title='Public menu' subtitle='The address and look diners see.'>
      <PublicSettingsContainer />
    </DashboardLayout>
  )
}
