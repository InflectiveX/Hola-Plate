import type { PublicDishDto, PublicMenuDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { MENU_FONT_INFO } from '@/lib/constants/publicMenu'
import { formatPrice } from '@/lib/utils/formatPrice'

interface DishTileProps {
  dish: PublicDishDto
  settings: PublicMenuDto['settings']
  onOpen: (slug: string) => void
}

export function DishTile({ dish, settings, onOpen }: DishTileProps) {
  const isMagazine = settings.layout === 'magazine'

  return (
    <li className='flex'>
      <button
        type='button'
        onClick={() => onOpen(dish.slug)}
        className={cn(
          'flex w-full cursor-pointer flex-col gap-1.5 rounded-2xl border border-stone-200 bg-white p-4 text-left shadow-xs transition outline-none hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-4 focus-visible:ring-(--brand)/40 motion-reduce:hover:translate-y-0',
          isMagazine && 'border-l-4 border-l-(--brand) p-6',
          !dish.isAvailable && 'opacity-60'
        )}>
        <span className='flex w-full items-start justify-between gap-3'>
          <span
            className={cn(
              'min-w-0 break-words text-stone-900',
              MENU_FONT_INFO[settings.font].heading,
              isMagazine ? 'text-2xl' : 'text-lg'
            )}>
            {dish.name}
          </span>
          <span className='font-ticket text-base whitespace-nowrap text-(--brand)'>
            {formatPrice(dish.priceCents)}
          </span>
        </span>
        {dish.description && (
          <span className='text-sm font-normal text-stone-600'>{dish.description}</span>
        )}
        <span className='flex flex-wrap gap-1.5 pt-1'>
          {!dish.isAvailable && (
            <span className='rounded-full bg-stone-900 px-2.5 py-0.5 text-xs text-white'>
              Sold out
            </span>
          )}
          {dish.dietaryTags.map(tag => (
            <span
              key={tag}
              className='rounded-full bg-(--brand)/10 px-2.5 py-0.5 text-xs font-semibold text-(--brand)'>
              {tag}
            </span>
          ))}
        </span>
      </button>
    </li>
  )
}
