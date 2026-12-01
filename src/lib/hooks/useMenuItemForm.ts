import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { type MenuItemDto, type MenuItemFormInput, menuItemFormSchema } from '@hola/shared'

import { toMenuItemForm, toMenuItemRequest } from '@/lib/menu/menuForm'
import { useMenuItemMutations } from '@/lib/menu/useMenuItemMutations'

export function useMenuItemForm(item: MenuItemDto | undefined, onSaved: () => void) {
  const form = useForm<MenuItemFormInput>({
    resolver: zodResolver(menuItemFormSchema),
    defaultValues: toMenuItemForm(item)
  })
  const { save } = useMenuItemMutations()
  const categoryId = useWatch({ control: form.control, name: 'categoryId' })

  const handleSave = form.handleSubmit(values =>
    save.mutate({ id: item?.id, item: toMenuItemRequest(values) }, { onSuccess: onSaved })
  )

  return {
    register: form.register,
    errors: form.formState.errors,
    categoryId,
    setCategoryId: (value: string) => form.setValue('categoryId', value),
    handleSave,
    isSaving: save.isPending
  }
}
