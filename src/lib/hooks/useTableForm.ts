import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type DiningTableDto, type TableFormInput, tableFormSchema } from '@hola/shared'

import { saveTable } from '@/lib/http/client/ordering'
import { useOrderingMutation } from '@/lib/ordering/orderingQueries'

export function useTableForm(table: DiningTableDto | undefined, onSaved: () => void) {
  const form = useForm<TableFormInput>({
    resolver: zodResolver(tableFormSchema),
    defaultValues: {
      number: table ? String(table.number) : '',
      seats: table ? String(table.seats) : '4',
      area: table?.area ?? ''
    }
  })
  const save = useOrderingMutation(saveTable, 'Table saved')

  const handleSave = form.handleSubmit(values =>
    save.mutate(
      {
        id: table?.id,
        table: { number: Number(values.number), seats: Number(values.seats), area: values.area }
      },
      { onSuccess: onSaved }
    )
  )

  return {
    register: form.register,
    errors: form.formState.errors,
    handleSave,
    isSaving: save.isPending
  }
}
