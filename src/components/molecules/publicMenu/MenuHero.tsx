import { MapPin, Phone } from 'lucide-react'

import type { PublicMenuDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { MENU_FONT_INFO } from '@/lib/constants/publicMenu'

interface MenuHeroProps {
  menu: PublicMenuDto
}

export function MenuHero({ menu }: MenuHeroProps) {
  const { restaurant, settings } = menu

  return (
    <header className='flex flex-col items-center gap-2 bg-(--brand) px-6 py-10 text-center text-white'>
      <p className='text-xs font-semibold tracking-[0.25em] uppercase'>{restaurant.cuisine}</p>
      <h1
        className={cn(
          'text-4xl! leading-tight! break-words sm:text-5xl!',
          MENU_FONT_INFO[settings.font].heading
        )}>
        {restaurant.name}
      </h1>
      {settings.tagline && <p className='max-w-md'>{settings.tagline}</p>}
      <p className='flex flex-wrap justify-center gap-x-5 gap-y-1 pt-2 text-sm'>
        <span className='flex items-center gap-1.5'>
          <MapPin aria-hidden='true' className='size-4' />
          {restaurant.city}
        </span>
        <span className='flex items-center gap-1.5'>
          <Phone aria-hidden='true' className='size-4' />
          {restaurant.phone}
        </span>
      </p>
    </header>
  )
}
