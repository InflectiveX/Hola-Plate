import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type CategoryInput, categoryInputSchema } from '@hola/shared'

const EMPTY_VALUES: CategoryInput = { name: '' }

export function useNewCategoryForm(onAdd: (name: string, done: () => void) => void) {
  const form = useForm<CategoryInput>({
    resolver: zodResolver(categoryInputSchema),
    defaultValues: EMPTY_VALUES
  })

  const handleAdd = form.handleSubmit(values => onAdd(values.name, () => form.reset()))

  return { register: form.register, errors: form.formState.errors, handleAdd }
}
