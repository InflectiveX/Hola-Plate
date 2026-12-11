import { FIELD_LIMITS, type RestaurantDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { useRestaurantDetailsForm } from '@/lib/hooks/useRestaurantDetailsForm'

interface EditRestaurantDialogProps {
  restaurant: RestaurantDto
  submitLabel: string
  onClose: () => void
}

export function EditRestaurantDialog({
  restaurant,
  submitLabel,
  onClose
}: EditRestaurantDialogProps) {
  const { register, errors, handleSave, isSaving } = useRestaurantDetailsForm(restaurant, onClose)

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='rounded-3xl bg-card font-app'>
        <DialogTitle>Restaurant details</DialogTitle>
        <DialogDescription>Diners see these on your menu.</DialogDescription>
        <form noValidate onSubmit={handleSave} className='flex flex-col gap-3'>
          <FormField
            id='edit-name'
            label='Restaurant name'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('restaurantName')}
            error={errors.restaurantName?.message}
          />
          <FormField
            id='edit-cuisine'
            label='Cuisine'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('cuisine')}
            error={errors.cuisine?.message}
          />
          <FormField
            id='edit-city'
            label='City'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('city')}
            error={errors.city?.message}
          />
          <FormField
            id='edit-phone'
            label='Phone'
            maxLength={FIELD_LIMITS.PHONE_MAX}
            registration={register('phone')}
            error={errors.phone?.message}
          />
          <ActionButton type='submit' isLoading={isSaving}>
            {submitLabel}
          </ActionButton>
        </form>
      </DialogContent>
    </Dialog>
  )
}
