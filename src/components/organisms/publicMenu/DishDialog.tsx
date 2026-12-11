import { type CSSProperties, lazy, type ReactNode, Suspense } from 'react'

import type { PublicDishDto, PublicMenuDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { cn } from '@/app/components/ui/utils'
import { DetailList } from '@/components/molecules/dashboard'
import { PlateLoader } from '@/components/shared'
import { env } from '@/lib/config/env'
import { formatPrice } from '@/lib/utils/formatPrice'

const DishArViewer = lazy(() => import('@/components/organisms/publicMenu/DishArViewer'))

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
        className={cn(
          'max-h-dvh content-start overflow-y-auto border-t-8 border-t-(--brand) bg-white font-app sm:max-h-[92dvh]',
          dish.modelUrl
            ? 'h-dvh max-w-full rounded-none sm:h-auto sm:max-w-3xl sm:rounded-3xl'
            : 'rounded-3xl'
        )}>
        <DialogTitle className='text-2xl'>{dish.name}</DialogTitle>
        <DialogDescription>{dish.description || 'No description yet.'}</DialogDescription>
        {!dish.isAvailable && (
          <p role='status' className='w-fit rounded-full bg-stone-900 px-3 py-1 text-xs text-white'>
            Sold out today
          </p>
        )}
        {dish.modelUrl && (
          <Suspense fallback={<PlateLoader label='Opening the 3D view…' />}>
            <DishArViewer url={dish.modelUrl} name={dish.name} />
          </Suspense>
        )}
        {!dish.modelUrl && dish.photoUrl && (
          <img
            src={`${env.apiUrl}${dish.photoUrl}`}
            alt={dish.name}
            width={800}
            height={600}
            className='aspect-4/3 w-full rounded-2xl object-cover'
          />
        )}
        <DetailList items={details} />
        {children}
      </DialogContent>
    </Dialog>
  )
}
