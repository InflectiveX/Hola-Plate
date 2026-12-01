import { TablesContainer } from '@/components/organisms/service'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function TablesPage() {
  return (
    <DashboardLayout title='Tables' subtitle='Seat guests, show codes and settle bills.'>
      <TablesContainer />
    </DashboardLayout>
  )
}
