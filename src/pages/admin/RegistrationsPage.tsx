import { RegistrationListContainer } from '@/components/organisms/dashboard'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function RegistrationsPage() {
  return (
    <DashboardLayout
      title='Registrations'
      subtitle='Review new restaurants. The oldest request is first.'>
      <RegistrationListContainer />
    </DashboardLayout>
  )
}
