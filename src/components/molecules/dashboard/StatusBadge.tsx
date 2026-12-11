import type { RestaurantStatus } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { STATUS_INFO } from '@/lib/constants/restaurants'

interface StatusBadgeProps {
  status: RestaurantStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, badge } = STATUS_INFO[status]

  return (
    <span className={cn('w-fit rounded-full px-3 py-1 text-xs font-semibold', badge)}>{label}</span>
  )
}
