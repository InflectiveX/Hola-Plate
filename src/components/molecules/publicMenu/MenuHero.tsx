import { Box, MapPin, Phone } from 'lucide-react'

import type { PublicDishDto, PublicMenuDto } from '@hola/shared'

import { HoloPlateLogo } from '@/app/components/landing/atoms/HoloPlateLogo'
import { cn } from '@/app/components/ui/utils'
import { env } from '@/lib/config/env'
import { MENU_FONT_INFO } from '@/lib/constants/publicMenu'

interface MenuHeroProps {
  menu: PublicMenuDto
  featured?: PublicDishDto
  onOpen: (slug: string) => void
}

export function MenuHero({ menu, featured, onOpen }: MenuHeroProps) {
  const { restaurant, settings } = menu

  return (
    <header className='bg-linear-to-br from-(--brand) to-[color-mix(in_srgb,var(--brand),black_55%)] text-white'>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3'>
        <HoloPlateLogo tone='light' size={40} animation='idle' />
        <a
          href={`tel:${restaurant.phone}`}
          className='flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white outline-none hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-white/60'>
          <Phone aria-hidden='true' className='size-4' />
          <span className='sr-only sm:not-sr-only'>{restaurant.phone}</span>
        </a>
      </div>
      <div className='mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 pt-4 pb-8 text-center @3xl:flex-row @3xl:justify-between @3xl:text-left'>
        <div className='flex flex-col items-center gap-3 @3xl:items-start'>
          <p className='flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase'>
            {restaurant.cuisine}
            <span aria-hidden='true'>•</span>
            <MapPin aria-hidden='true' className='size-3.5' />
            {restaurant.city}
          </p>
          <h1
            className={cn(
              'text-4xl! leading-tight! break-words @3xl:text-6xl!',
              MENU_FONT_INFO[settings.font].heading
            )}>
            {restaurant.name}
          </h1>
          {settings.tagline && <p className='max-w-md text-white/90'>{settings.tagline}</p>}
        </div>
        {featured?.photoUrl && (
          <button
            type='button'
            onClick={() => onOpen(featured.slug)}
            className='group flex w-full max-w-sm cursor-pointer items-center gap-4 rounded-3xl bg-white p-3 text-left text-stone-900 shadow-2xl transition outline-none hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-white/60'>
            <img
              src={`${env.apiUrl}${featured.photoUrl}`}
              alt=''
              width={112}
              height={112}
              className='size-28 shrink-0 rounded-2xl object-cover transition group-hover:scale-105'
            />
            <span className='flex min-w-0 flex-col gap-1'>
              <span className='text-xs font-bold tracking-widest text-(--brand) uppercase'>
                Chef&apos;s pick
              </span>
              <span className='text-lg leading-tight font-extrabold'>{featured.name}</span>
              <span className='flex items-center gap-1.5 text-sm font-normal text-stone-600'>
                <Box aria-hidden='true' className='size-4' />
                Try it in 3D &amp; AR
              </span>
            </span>
          </button>
        )}
      </div>
    </header>
  )
}
