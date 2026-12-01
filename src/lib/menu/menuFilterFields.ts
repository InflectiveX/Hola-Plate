import { type CategoryDto, FIELD_LIMITS, MENU_ITEM_STATUS_KEYS } from '@hola/shared'

import { ITEM_STATUS_INFO } from '@/lib/constants/menu'
import type { FilterField } from '@/types/table'

export function getMenuFilterFields(categories: readonly CategoryDto[]): FilterField[] {
  return [
    {
      type: 'search',
      key: 'search',
      label: 'Search',
      placeholder: 'Dish name',
      maxLength: FIELD_LIMITS.NAME
    },
    {
      type: 'select',
      key: 'categoryId',
      label: 'Category',
      options: [
        { value: '', label: 'All categories' },
        ...categories.map(category => ({ value: category.id, label: category.name }))
      ]
    },
    {
      type: 'select',
      key: 'status',
      label: 'Status',
      options: [
        { value: '', label: 'All statuses' },
        ...MENU_ITEM_STATUS_KEYS.map(status => ({
          value: status,
          label: ITEM_STATUS_INFO[status].label
        }))
      ]
    }
  ]
}
