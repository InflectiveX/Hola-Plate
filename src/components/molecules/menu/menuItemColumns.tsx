import type { MenuItemDto } from '@hola/shared'

import { PlateAvatar } from '@/components/atoms'
import { ItemBadges } from '@/components/molecules/menu/ItemBadges'
import { formatDate } from '@/lib/utils/formatDate'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getInitials } from '@/lib/utils/getInitials'
import type { TableColumn } from '@/types/table'

export const MENU_ITEM_COLUMNS: readonly TableColumn<MenuItemDto>[] = [
  {
    id: 'dish',
    header: 'Dish',
    cell: row => (
      <div className='flex min-w-56 items-center gap-3'>
        <PlateAvatar initials={getInitials(row.name)} size='sm' />
        <div className='flex min-w-0 flex-col'>
          <span className='font-bold'>{row.name}</span>
          <span className='line-clamp-1 max-w-72 text-muted-foreground'>{row.description}</span>
        </div>
      </div>
    )
  },
  {
    id: 'category',
    header: 'Category',
    className: 'whitespace-nowrap',
    cell: row => row.categoryName ?? '—'
  },
  {
    id: 'price',
    header: 'Price',
    className: 'whitespace-nowrap text-right',
    cell: row => <span className='font-ticket'>{formatPrice(row.priceCents)}</span>
  },
  {
    id: 'prep',
    header: 'Prep',
    className: 'whitespace-nowrap',
    cell: row => (row.prepMinutes ? `${row.prepMinutes} min` : '—')
  },
  { id: 'status', header: 'Status', cell: row => <ItemBadges item={row} /> },
  {
    id: 'updated',
    header: 'Updated',
    className: 'whitespace-nowrap',
    cell: row => <span className='font-ticket text-xs'>{formatDate(row.updatedAt)}</span>
  }
]
