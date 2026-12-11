import type { RegistrationDto } from '@hola/shared'

import { PlateAvatar } from '@/components/atoms'
import { StatusBadge } from '@/components/molecules/dashboard/StatusBadge'
import { PRODUCT_LABELS } from '@/lib/constants/restaurants'
import { formatDate } from '@/lib/utils/formatDate'
import { getInitials } from '@/lib/utils/getInitials'
import type { TableColumn } from '@/types/table'

export const REGISTRATION_COLUMNS: readonly TableColumn<RegistrationDto>[] = [
  {
    id: 'restaurant',
    header: 'Restaurant',
    cell: row => (
      <div className='flex items-center gap-3'>
        <PlateAvatar initials={getInitials(row.name)} size='sm' />
        <div className='flex flex-col'>
          <span className='font-bold whitespace-nowrap'>{row.name}</span>
          <span className='text-muted-foreground'>{row.cuisine}</span>
        </div>
      </div>
    )
  },
  {
    id: 'owner',
    header: 'Owner',
    cell: row => (
      <div className='flex flex-col'>
        <span className='font-medium'>{row.ownerName}</span>
        <span className='text-muted-foreground'>{row.ownerEmail}</span>
      </div>
    )
  },
  {
    id: 'contact',
    header: 'Contact',
    className: 'whitespace-nowrap',
    cell: row => (
      <div className='flex flex-col'>
        <span>{row.phone}</span>
        <span className='text-muted-foreground'>{row.city}</span>
      </div>
    )
  },
  {
    id: 'product',
    header: 'Product',
    className: 'whitespace-nowrap',
    cell: row => PRODUCT_LABELS[row.product]
  },
  { id: 'status', header: 'Status', cell: row => <StatusBadge status={row.status} /> },
  {
    id: 'registered',
    header: 'Registered',
    className: 'whitespace-nowrap',
    cell: row => <span className='font-ticket text-xs'>{formatDate(row.createdAt)}</span>
  }
]
