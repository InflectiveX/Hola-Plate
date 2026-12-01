import type { MenuItemDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { ITEM_STATUS_INFO } from '@/lib/constants/menu'

interface ItemBadgesProps {
  item: MenuItemDto
}

export function ItemBadges({ item }: ItemBadgesProps) {
  const { label, badge } = ITEM_STATUS_INFO[item.status]

  return (
    <span className='flex flex-wrap items-center gap-1.5'>
      <span className={cn('rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap', badge)}>
        {label}
      </span>
      {!item.isAvailable && (
        <span className='rounded-full bg-destructive px-3 py-1 text-xs font-semibold whitespace-nowrap text-destructive-foreground'>
          Sold out
        </span>
      )}
    </span>
  )
}
