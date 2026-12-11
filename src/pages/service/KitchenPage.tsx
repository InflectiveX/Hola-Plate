import { KitchenBoard } from '@/components/organisms/service'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function KitchenPage() {
  return (
    <DashboardLayout title='Kitchen' subtitle='Oldest orders first.'>
      <KitchenBoard />
    </DashboardLayout>
  )
}
