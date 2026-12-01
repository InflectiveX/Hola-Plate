import { QrListContainer } from '@/components/organisms/qr'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function QrCodesPage() {
  return (
    <DashboardLayout title='QR codes' subtitle='Print them for tables, counters and flyers.'>
      <QrListContainer />
    </DashboardLayout>
  )
}
