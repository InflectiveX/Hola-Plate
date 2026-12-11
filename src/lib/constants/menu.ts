import { MENU_ITEM_STATUS, type MenuItemStatus } from '@hola/shared'

interface ItemStatusInfo {
  label: string
  badge: string
  tint: string
}

export const ITEM_STATUS_INFO: Record<MenuItemStatus, ItemStatusInfo> = {
  [MENU_ITEM_STATUS.DRAFT]: {
    label: 'Draft',
    badge: 'bg-accent/15 text-foreground',
    tint: 'from-accent/25'
  },
  [MENU_ITEM_STATUS.PUBLISHED]: {
    label: 'Published',
    badge: 'bg-success/15 text-success',
    tint: 'from-success/20'
  },
  [MENU_ITEM_STATUS.ARCHIVED]: {
    label: 'Archived',
    badge: 'bg-muted text-muted-foreground',
    tint: 'from-muted'
  }
}
