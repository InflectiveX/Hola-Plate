import type { MenuItemStatus } from '@hola/shared'
import { MENU_ITEM_STATUS, type MenuAccessDto, type MenuItemDto } from '@hola/shared'

import type { RowAction } from '@/types/table'

interface ItemHandlers {
  onEdit: (item: MenuItemDto) => void
  onModel: (item: MenuItemDto) => void
  onStatus: (item: MenuItemDto, status: MenuItemStatus) => void
  onAvailability: (item: MenuItemDto, isAvailable: boolean) => void
}

const { DRAFT, PUBLISHED, ARCHIVED } = MENU_ITEM_STATUS

/** The legal status moves, matching the API. */
const STATUS_ACTIONS: Record<MenuItemStatus, { label: string; to: MenuItemStatus }[]> = {
  [DRAFT]: [
    { label: 'Publish', to: PUBLISHED },
    { label: 'Archive', to: ARCHIVED }
  ],
  [PUBLISHED]: [
    { label: 'Unpublish', to: DRAFT },
    { label: 'Archive', to: ARCHIVED }
  ],
  [ARCHIVED]: [{ label: 'Restore as draft', to: DRAFT }]
}

/** Row menu entries the caller is allowed to use. */
export function getItemActions(
  item: MenuItemDto,
  access: MenuAccessDto | undefined,
  handlers: ItemHandlers
): RowAction[] {
  const actions: RowAction[] = []

  if (access?.canWrite) {
    actions.push({ label: 'Edit', onSelect: () => handlers.onEdit(item) })
  }
  if (access?.canUploadModel && item.status !== ARCHIVED) {
    actions.push({ label: '3D model', onSelect: () => handlers.onModel(item) })
  }
  if (access?.canToggleAvailability && item.status !== ARCHIVED) {
    actions.push({
      label: item.isAvailable ? 'Mark sold out' : 'Mark available',
      onSelect: () => handlers.onAvailability(item, !item.isAvailable)
    })
  }
  if (access?.canPublish) {
    actions.push(
      ...STATUS_ACTIONS[item.status].map(({ label, to }) => ({
        label,
        onSelect: () => handlers.onStatus(item, to),
        isDestructive: to === ARCHIVED
      }))
    )
  }
  return actions
}
