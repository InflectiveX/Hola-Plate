import type { ReactNode } from 'react'

import type { MenuItemDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { PlateAvatar } from '@/components/atoms'
import { TicketDivider } from '@/components/molecules/dashboard'
import { ItemBadges } from '@/components/molecules/menu/ItemBadges'
import { ITEM_STATUS_INFO } from '@/lib/constants/menu'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getInitials } from '@/lib/utils/getInitials'

interface MenuItemCardProps {
  item: MenuItemDto
  menu: ReactNode
}

/** A dish drawn as an order ticket. */
export function MenuItemCard({ item, menu }: MenuItemCardProps) {
  const { name, categoryName, description, priceCents, prepMinutes, calories } = item
  const tags = [...item.dietaryTags, ...item.allergens]

  return (
    <article className='group flex w-full min-w-0 flex-col rounded-3xl border border-border bg-card shadow-[0_2px_6px_rgb(20_17_16/0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgb(107_18_18/0.16)] motion-reduce:hover:translate-y-0'>
      <header
        className={cn(
          'flex flex-col gap-4 rounded-t-3xl bg-linear-to-b to-transparent p-5 pb-2',
          ITEM_STATUS_INFO[item.status].tint
        )}>
        <div className='flex items-center justify-between gap-2'>
          <ItemBadges item={item} />
          <div className='-mr-2'>{menu}</div>
        </div>
        <div className='flex items-center gap-4'>
          <PlateAvatar
            initials={getInitials(name)}
            size='lg'
            className={cn(
              'transition-transform duration-500 group-hover:rotate-12 motion-reduce:group-hover:rotate-0',
              !item.isAvailable && 'grayscale'
            )}
          />
          <div className='flex min-w-0 flex-col gap-0.5'>
            <h2
              title={name}
              className='line-clamp-2 text-lg! leading-snug! font-extrabold! tracking-tight break-words'>
              {name}
            </h2>
            <p className='truncate text-sm text-muted-foreground'>
              {categoryName ?? 'No category'}
            </p>
          </div>
        </div>
      </header>

      <TicketDivider />

      <div className='flex flex-col gap-3 px-5 py-2'>
        <p className='line-clamp-2 min-h-10 text-sm text-muted-foreground'>
          {description || 'No description yet.'}
        </p>
        <ul aria-label='Dietary tags and allergens' className='flex flex-wrap gap-1.5'>
          {tags.map(tag => (
            <li key={tag} className='rounded-full border border-border px-2.5 py-0.5 text-xs'>
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <dl className='mx-3 mt-auto mb-3 grid grid-cols-[1fr_auto_auto] gap-4 rounded-2xl bg-ink px-4 py-3 text-ink-foreground'>
        <div className='flex flex-col'>
          <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>Price</dt>
          <dd className='font-ticket text-base text-accent'>{formatPrice(priceCents)}</dd>
        </div>
        <div className='flex flex-col text-right'>
          <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>Prep</dt>
          <dd className='text-sm font-semibold'>{prepMinutes ? `${prepMinutes} min` : '—'}</dd>
        </div>
        <div className='flex flex-col text-right'>
          <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>Kcal</dt>
          <dd className='text-sm font-semibold'>{calories ?? '—'}</dd>
        </div>
      </dl>
    </article>
  )
}
