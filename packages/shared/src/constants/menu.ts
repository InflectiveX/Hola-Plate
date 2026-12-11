export const MENU_ITEM_STATUS = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED'
} as const

export type MenuItemStatus = (typeof MENU_ITEM_STATUS)[keyof typeof MENU_ITEM_STATUS]

export const MENU_ITEM_STATUS_KEYS = Object.values(MENU_ITEM_STATUS) as [
  MenuItemStatus,
  ...MenuItemStatus[]
]

/** The API accepts exactly these values. */
export const ALLERGENS = [
  'Gluten',
  'Dairy',
  'Eggs',
  'Nuts',
  'Peanuts',
  'Soy',
  'Fish',
  'Shellfish',
  'Sesame'
] as const

export const DIETARY_TAGS = ['Vegetarian', 'Vegan', 'Gluten free', 'Halal'] as const

export const MENU_LIMITS = {
  PRICE_MAX: 1_000_000,
  CALORIES_MAX: 20_000,
  PREP_MINUTES_MAX: 1_440
} as const
