import { AnalyticsContainer } from '@/components/organisms/service'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function AnalyticsPage() {
  return (
    <DashboardLayout title='Analytics' subtitle='What diners look at and buy.'>
      <AnalyticsContainer />
    </DashboardLayout>
  )
}
