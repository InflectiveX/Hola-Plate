import { OrdersContainer } from '@/components/organisms/service'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function OrdersPage() {
  return (
    <DashboardLayout title='Orders' subtitle='Updates every few seconds.'>
      <OrdersContainer />
    </DashboardLayout>
  )
}
