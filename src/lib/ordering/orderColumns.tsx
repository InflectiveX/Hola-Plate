import { ORDER_STATUS_KEYS, type OrderDto } from '@hola/shared'

import { StatusPill } from '@/components/molecules/dashboard'
import { ORDER_STATUS_INFO } from '@/lib/constants/ordering'
import { formatTime } from '@/lib/utils/formatDate'
import { formatPrice } from '@/lib/utils/formatPrice'
import type { FilterField, TableColumn } from '@/types/table'

export const ORDER_COLUMNS: readonly TableColumn<OrderDto>[] = [
  {
    id: 'table',
    header: 'Table',
    cell: row => <span className='font-bold whitespace-nowrap'>Table {row.tableNumber}</span>
  },
  {
    id: 'dishes',
    header: 'Dishes',
    cell: row => row.items.map(item => `${item.quantity} × ${item.name}`).join(', ')
  },
  {
    id: 'status',
    header: 'Status',
    cell: row => (
      <StatusPill
        label={ORDER_STATUS_INFO[row.status].label}
        className={ORDER_STATUS_INFO[row.status].badge}
      />
    )
  },
  {
    id: 'total',
    header: 'Total',
    cell: row => <span className='font-ticket'>{formatPrice(row.totalCents)}</span>
  },
  { id: 'time', header: 'Placed', cell: row => formatTime(row.createdAt) }
]

export const ORDER_FILTER_FIELDS: readonly FilterField[] = [
  {
    type: 'select',
    key: 'status',
    label: 'Status',
    options: [
      { value: '', label: 'In progress' },
      ...ORDER_STATUS_KEYS.map(value => ({ value, label: ORDER_STATUS_INFO[value].label }))
    ]
  },
  { type: 'search', key: 'table', label: 'Table number', placeholder: '4', maxLength: 3 }
]
