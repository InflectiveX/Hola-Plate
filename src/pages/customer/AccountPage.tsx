import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function AccountPage() {
  return (
    <DashboardLayout title='Your account' subtitle='Your visits and favourite dishes.'>
      <p className='rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground'>
        Past visits will appear here once restaurants start taking orders.
      </p>
    </DashboardLayout>
  )
}
