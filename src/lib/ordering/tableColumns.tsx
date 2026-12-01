import { type DiningTableDto, FIELD_LIMITS, TABLE_STATUS_KEYS } from '@hola/shared'

import { StatusPill } from '@/components/molecules/dashboard'
import { TABLE_STATUS_INFO } from '@/lib/constants/ordering'
import { formatPrice } from '@/lib/utils/formatPrice'
import type { FilterField, TableColumn } from '@/types/table'

export const TABLE_COLUMNS: readonly TableColumn<DiningTableDto>[] = [
  {
    id: 'table',
    header: 'Table',
    cell: row => <span className='font-bold'>Table {row.number}</span>
  },
  { id: 'area', header: 'Area', cell: row => row.area || '—' },
  { id: 'seats', header: 'Seats', cell: row => row.seats },
  {
    id: 'status',
    header: 'Status',
    cell: row => (
      <StatusPill
        label={TABLE_STATUS_INFO[row.status].label}
        className={TABLE_STATUS_INFO[row.status].badge}
      />
    )
  },
  {
    id: 'bill',
    header: 'Open bill',
    cell: row => (
      <span className='font-ticket'>
        {row.status === 'OCCUPIED' ? formatPrice(row.openTotalCents) : '—'}
        {row.billRequestedAt && <strong className='ml-2 text-destructive'>Requested</strong>}
      </span>
    )
  }
]

export const TABLE_FILTER_FIELDS: readonly FilterField[] = [
  {
    type: 'search',
    key: 'search',
    label: 'Search',
    placeholder: 'Number or area',
    maxLength: FIELD_LIMITS.NAME
  },
  {
    type: 'select',
    key: 'status',
    label: 'Status',
    options: [
      { value: '', label: 'All statuses' },
      ...TABLE_STATUS_KEYS.map(value => ({ value, label: TABLE_STATUS_INFO[value].label }))
    ]
  }
]
