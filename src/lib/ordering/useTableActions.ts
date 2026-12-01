import { type DiningTableDto, type Role, TABLE_STATUS } from '@hola/shared'

import { TABLE_ROLES } from '@/lib/constants/ordering'
import { updateTableStatus } from '@/lib/http/client/ordering'
import { useOrderingMutation } from '@/lib/ordering/orderingQueries'
import type { TableDialog } from '@/types/ordering'
import type { RowAction } from '@/types/table'

/** Row menu entries for a table, limited to what the role may do. */
export function useTableActions(role: Role | undefined, open: (dialog: TableDialog) => void) {
  const status = useOrderingMutation(updateTableStatus, 'Table updated')

  return (table: DiningTableDto): RowAction[] => {
    const actions: RowAction[] = []
    const may = (roles: readonly Role[]) => Boolean(role && roles.includes(role))
    const setStatus = (next: DiningTableDto['status']) =>
      status.mutate({ id: table.id, status: next })

    if (table.status === TABLE_STATUS.OCCUPIED) {
      actions.push({ label: 'View bill', onSelect: () => open({ kind: 'bill', table }) })
    }
    if (may(TABLE_ROLES.seat)) {
      if (table.status === TABLE_STATUS.AVAILABLE) {
        actions.push({ label: 'Seat guests', onSelect: () => setStatus(TABLE_STATUS.OCCUPIED) })
      } else {
        const label = table.status === TABLE_STATUS.CLEANING ? 'Mark cleaned' : 'Free table'
        actions.push({ label, onSelect: () => setStatus(TABLE_STATUS.AVAILABLE) })
      }
    }
    if (may(TABLE_ROLES.manage)) {
      actions.push(
        { label: 'Show QR code', onSelect: () => open({ kind: 'code', table }) },
        { label: 'Edit', onSelect: () => open({ kind: 'edit', table }) },
        { label: 'New QR code', onSelect: () => open({ kind: 'new-code', table }) },
        { label: 'Delete', onSelect: () => open({ kind: 'delete', table }), isDestructive: true }
      )
    }
    return actions
  }
}
