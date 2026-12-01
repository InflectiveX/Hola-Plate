import type { CSSProperties, ReactNode } from 'react'

import type { PublicDishDto, PublicMenuDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { DetailList } from '@/components/molecules/dashboard'
import { formatPrice } from '@/lib/utils/formatPrice'

interface DishDialogProps {
  dish: PublicDishDto
  settings: PublicMenuDto['settings']
  onClose: () => void
  children?: ReactNode
}

export function DishDialog({ dish, settings, onClose, children }: DishDialogProps) {
  const details = [{ label: 'Price', value: formatPrice(dish.priceCents) }]
  if (dish.prepMinutes !== null) {
    details.push({ label: 'Prep time', value: `${dish.prepMinutes} min` })
  }
  if (dish.calories !== null) {
    details.push({ label: 'Calories', value: String(dish.calories) })
  }
  if (settings.showAllergens) {
    details.push({ label: 'Allergens', value: dish.allergens.join(', ') || 'None listed' })
  }
  if (dish.dietaryTags.length > 0) {
    details.push({ label: 'Dietary', value: dish.dietaryTags.join(', ') })
  }
  const brand = { '--brand': settings.brandColor } as CSSProperties

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent
        style={brand}
        className='rounded-3xl border-t-8 border-t-(--brand) bg-white font-app'>
        <DialogTitle className='text-2xl'>{dish.name}</DialogTitle>
        <DialogDescription>{dish.description || 'No description yet.'}</DialogDescription>
        {!dish.isAvailable && (
          <p role='status' className='w-fit rounded-full bg-stone-900 px-3 py-1 text-xs text-white'>
            Sold out today
          </p>
        )}
        <DetailList items={details} />
        {children}
      </DialogContent>
    </Dialog>
  )
}
