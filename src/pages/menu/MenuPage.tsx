import { MenuItemListContainer } from '@/components/organisms/menu'
import { DashboardLayout } from '@/layouts/DashboardLayout'

export default function MenuPage() {
  return (
    <DashboardLayout title='Menu' subtitle='Your dishes, from draft to published.'>
      <MenuItemListContainer />
    </DashboardLayout>
  )
}
