import { FIELD_LIMITS, PRODUCT_KEYS, RESTAURANT_STATUS_KEYS } from '@hola/shared'

import { PRODUCT_LABELS, STATUS_INFO } from '@/lib/constants/restaurants'
import type { FilterField } from '@/types/table'

export const REGISTRATION_FILTER_FIELDS: readonly FilterField[] = [
  {
    type: 'search',
    key: 'search',
    label: 'Search',
    placeholder: 'Restaurant, owner or email',
    maxLength: FIELD_LIMITS.NAME
  },
  {
    type: 'select',
    key: 'status',
    label: 'Status',
    options: RESTAURANT_STATUS_KEYS.map(status => ({
      value: status,
      label: STATUS_INFO[status].label
    }))
  },
  {
    type: 'select',
    key: 'product',
    label: 'Product',
    options: [
      { value: '', label: 'All products' },
      ...PRODUCT_KEYS.map(product => ({ value: product, label: PRODUCT_LABELS[product] }))
    ]
  }
]
