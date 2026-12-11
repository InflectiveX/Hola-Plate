import type { MenuItemDto } from '@hola/shared'
import { ALLERGENS, type CategoryDto, DIETARY_TAGS, FIELD_LIMITS } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton, SelectInput } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { ChoiceChips } from '@/components/molecules/menu'
import { useMenuItemForm } from '@/lib/hooks/useMenuItemForm'

interface MenuItemFormDialogProps {
  item?: MenuItemDto
  categories: readonly CategoryDto[]
  onClose: () => void
}

export function MenuItemFormDialog({ item, categories, onClose }: MenuItemFormDialogProps) {
  const { register, errors, categoryId, setCategoryId, handleSave, isSaving } = useMenuItemForm(
    item,
    onClose
  )
  const categoryOptions = [
    { value: '', label: 'No category yet' },
    ...categories.map(category => ({ value: category.id, label: category.name }))
  ]

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='max-h-[90dvh] overflow-y-auto rounded-3xl bg-card font-app sm:max-w-2xl'>
        <DialogTitle>{item ? `Edit ${item.name}` : 'Add a dish'}</DialogTitle>
        <DialogDescription>
          New dishes are saved as drafts. Publishing needs a price and a category.
        </DialogDescription>
        <form noValidate onSubmit={handleSave} className='flex flex-col gap-4'>
          <FormField
            id='dish-name'
            label='Name'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('name')}
            error={errors.name?.message}
          />
          <FormField
            id='dish-description'
            label='Description'
            maxLength={FIELD_LIMITS.DESCRIPTION}
            registration={register('description')}
            error={errors.description?.message}
          />
          <div className='grid gap-4 sm:grid-cols-2'>
            <div className='flex flex-col gap-1.5'>
              <label htmlFor='dish-category' className='text-sm! font-semibold'>
                Category
              </label>
              <SelectInput
                id='dish-category'
                value={categoryId}
                options={categoryOptions}
                onChange={setCategoryId}
                className='h-12 rounded-xl'
              />
            </div>
            <FormField
              id='dish-price'
              label='Price'
              placeholder='12.50'
              registration={register('price')}
              error={errors.price?.message}
            />
            <FormField
              id='dish-prep'
              label='Prep time (minutes)'
              registration={register('prepMinutes')}
              error={errors.prepMinutes?.message}
            />
            <FormField
              id='dish-calories'
              label='Calories'
              registration={register('calories')}
              error={errors.calories?.message}
            />
          </div>
          <ChoiceChips
            legend='Allergens'
            options={ALLERGENS}
            registration={register('allergens')}
          />
          <ChoiceChips
            legend='Dietary tags'
            options={DIETARY_TAGS}
            registration={register('dietaryTags')}
          />
          <ActionButton type='submit' isLoading={isSaving}>
            {item ? 'Save changes' : 'Add dish'}
          </ActionButton>
        </form>
      </DialogContent>
    </Dialog>
  )
}
