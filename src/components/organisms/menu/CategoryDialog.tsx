import { type CategoryDto, FIELD_LIMITS } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { CategoryRow } from '@/components/organisms/menu/CategoryRow'
import { useNewCategoryForm } from '@/lib/hooks/useNewCategoryForm'
import { useCategoryMutations } from '@/lib/menu/useCategoryMutations'

interface CategoryDialogProps {
  categories: readonly CategoryDto[]
  onClose: () => void
}

export function CategoryDialog({ categories, onClose }: CategoryDialogProps) {
  const { create, rename, remove, reorder } = useCategoryMutations()
  const ids = categories.map(category => category.id)
  const move = (from: number, to: number) => {
    const next = [...ids]
    next.splice(to, 0, ...next.splice(from, 1))
    reorder.mutate(next)
  }
  const { register, errors, handleAdd } = useNewCategoryForm((name, done) =>
    create.mutate(name, { onSuccess: done })
  )

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='max-h-[90dvh] overflow-y-auto rounded-3xl bg-card font-app sm:max-w-xl'>
        <DialogTitle>Categories</DialogTitle>
        <DialogDescription>
          Group your dishes. A category must be empty before you delete it.
        </DialogDescription>
        <form noValidate onSubmit={handleAdd} className='flex flex-col gap-3'>
          <FormField
            id='new-category'
            label='New category'
            placeholder='Starters'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('name')}
            error={errors.name?.message}
          />
          <ActionButton type='submit' isLoading={create.isPending}>
            Add category
          </ActionButton>
        </form>
        <ul className='flex flex-col gap-2'>
          {categories.map((category, position) => (
            <CategoryRow
              key={category.id}
              category={category}
              onRename={name => rename.mutate({ id: category.id, name })}
              onDelete={() => remove.mutate(category.id)}
              onMoveUp={position > 0 ? () => move(position, position - 1) : undefined}
              onMoveDown={
                position < ids.length - 1 ? () => move(position, position + 1) : undefined
              }
            />
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
