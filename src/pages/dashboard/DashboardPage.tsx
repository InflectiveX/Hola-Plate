import { StaffHome } from '@/components/organisms/dashboard'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function DashboardPage() {
  return (
    <DashboardLayout title='Your restaurant' subtitle='Status and tools for your team.'>
      <StaffHome />
    </DashboardLayout>
  )
}
