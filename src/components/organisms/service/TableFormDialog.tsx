import { type DiningTableDto, FIELD_LIMITS } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { useTableForm } from '@/lib/hooks/useTableForm'

interface TableFormDialogProps {
  table?: DiningTableDto
  onClose: () => void
}

export function TableFormDialog({ table, onClose }: TableFormDialogProps) {
  const { register, errors, handleSave, isSaving } = useTableForm(table, onClose)

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='rounded-3xl bg-card font-app'>
        <DialogTitle>{table ? `Edit table ${table.number}` : 'Add a table'}</DialogTitle>
        <DialogDescription>Each table gets its own QR code.</DialogDescription>
        <form noValidate onSubmit={handleSave} className='flex flex-col gap-3'>
          <FormField
            id='table-number'
            label='Table number'
            registration={register('number')}
            error={errors.number?.message}
          />
          <FormField
            id='table-seats'
            label='Seats'
            registration={register('seats')}
            error={errors.seats?.message}
          />
          <FormField
            id='table-area'
            label='Area'
            placeholder='Terrace'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('area')}
            error={errors.area?.message}
          />
          <ActionButton type='submit' isLoading={isSaving}>
            Save table
          </ActionButton>
        </form>
      </DialogContent>
    </Dialog>
  )
}
