import { Box, ChefHat, Clock, Flame } from 'lucide-react'

import type { PublicDishDto, PublicMenuDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { env } from '@/lib/config/env'
import { MENU_FONT_INFO, MENU_LAYOUT_INFO } from '@/lib/constants/publicMenu'
import { formatPrice } from '@/lib/utils/formatPrice'

interface DishTileProps {
  dish: PublicDishDto
  settings: PublicMenuDto['settings']
  onOpen: (slug: string) => void
}

export function DishTile({ dish, settings, onOpen }: DishTileProps) {
  const layout = MENU_LAYOUT_INFO[settings.layout]

  return (
    <li className='flex'>
      <button
        type='button'
        onClick={() => onOpen(dish.slug)}
        className={cn(
          'group flex w-full cursor-pointer overflow-hidden rounded-3xl border border-stone-200 bg-white text-left shadow-sm transition outline-none hover:-translate-y-1 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-(--brand)/40 active:scale-[0.99] motion-reduce:hover:translate-y-0',
          layout.card,
          !dish.isAvailable && 'opacity-60'
        )}>
        <span className={cn('relative block shrink-0 overflow-hidden bg-stone-100', layout.image)}>
          {dish.photoUrl ? (
            <img
              src={`${env.apiUrl}${dish.photoUrl}`}
              alt=''
              width={800}
              height={600}
              loading='lazy'
              className='absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-110 motion-reduce:group-hover:scale-100'
            />
          ) : (
            <span className='absolute inset-0 flex items-center justify-center bg-linear-to-br from-(--brand)/5 to-(--brand)/20 text-(--brand)'>
              <ChefHat aria-hidden='true' className='size-10' />
            </span>
          )}
          {dish.modelUrl && (
            <span className='absolute top-2 left-2 flex items-center gap-1 rounded-full bg-stone-900/85 px-2.5 py-1 text-xs font-bold text-white backdrop-blur'>
              <Box aria-hidden='true' className='size-3.5' />
              3D & AR
            </span>
          )}
          {!dish.isAvailable && (
            <span className='absolute right-2 bottom-2 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-stone-900'>
              Sold out
            </span>
          )}
        </span>
        <span className='flex min-w-0 flex-1 flex-col gap-2 p-4'>
          <span
            className={cn(
              'text-lg leading-snug break-words text-stone-900',
              MENU_FONT_INFO[settings.font].heading
            )}>
            {dish.name}
          </span>
          {dish.description && (
            <span className='line-clamp-2 text-sm font-normal text-stone-600'>
              {dish.description}
            </span>
          )}
          <span className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-stone-500'>
            {settings.showPrepTime && dish.prepMinutes !== null && (
              <span className='flex items-center gap-1'>
                <Clock aria-hidden='true' className='size-3.5' />
                {dish.prepMinutes} min
              </span>
            )}
            {settings.showCalories && dish.calories !== null && (
              <span className='flex items-center gap-1'>
                <Flame aria-hidden='true' className='size-3.5' />
                {dish.calories} kcal
              </span>
            )}
            {dish.dietaryTags.map(tag => (
              <span key={tag} className='font-semibold text-(--brand)'>
                {tag}
              </span>
            ))}
          </span>
          <span className='mt-auto flex flex-wrap items-center justify-between gap-2 pt-1'>
            <span className='font-ticket text-base font-bold whitespace-nowrap text-stone-900'>
              {formatPrice(dish.priceCents)}
            </span>
            <span className='rounded-full bg-(--brand) px-4 py-1.5 text-xs font-bold text-white'>
              View
            </span>
          </span>
        </span>
      </button>
    </li>
  )
}
