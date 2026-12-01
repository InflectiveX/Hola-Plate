import type { DiningTableDto } from '@hola/shared'

import { ConfirmDialog } from '@/components/shared'
import { deleteTable, regenerateTableCode } from '@/lib/http/client/ordering'
import { useOrderingMutation } from '@/lib/ordering/orderingQueries'

interface TableConfirmDialogProps {
  kind: 'delete' | 'new-code'
  table: DiningTableDto
  onClose: () => void
}

export function TableConfirmDialog({ kind, table, onClose }: TableConfirmDialogProps) {
  const regenerate = useOrderingMutation(regenerateTableCode, 'New code made. Reprint it.')
  const remove = useOrderingMutation(deleteTable, 'Table deleted')
  const isDelete = kind === 'delete'

  return (
    <ConfirmDialog
      title={isDelete ? `Delete table ${table.number}?` : `New code for table ${table.number}?`}
      description={
        isDelete
          ? 'Its printed QR code will stop working.'
          : 'The printed QR code will stop working until you replace it.'
      }
      confirmLabel={isDelete ? 'Delete table' : 'Make new code'}
      onConfirm={() => (isDelete ? remove : regenerate).mutate(table.id)}
      onClose={onClose}
    />
  )
}
