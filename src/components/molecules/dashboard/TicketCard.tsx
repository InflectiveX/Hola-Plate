import type { ReactNode } from 'react'

import { cn } from '@/app/components/ui/utils'
import { PlateAvatar } from '@/components/atoms'
import { TicketDivider } from '@/components/molecules/dashboard/TicketDivider'

interface TicketCardProps {
  /** Short text on the plate, such as initials or a table number. */
  plate: string
  title: string
  subtitle: string
  badge: ReactNode
  menu?: ReactNode
  /** Gradient class for the top of the ticket. */
  tint: string
  /** The dark strip at the bottom. */
  footer: readonly { label: string; value: string }[]
  children?: ReactNode
}

export function TicketCard({
  plate,
  title,
  subtitle,
  badge,
  menu,
  tint,
  footer,
  children
}: TicketCardProps) {
  return (
    <article className='group flex w-full min-w-0 flex-col rounded-3xl border border-border bg-card shadow-[0_2px_6px_rgb(20_17_16/0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgb(107_18_18/0.16)] motion-reduce:hover:translate-y-0'>
      <header
        className={cn(
          'flex flex-col gap-4 rounded-t-3xl bg-linear-to-b to-transparent p-5 pb-2',
          tint
        )}>
        <div className='flex items-center justify-between gap-2'>
          {badge}
          <div className='-mr-2'>{menu}</div>
        </div>
        <div className='flex items-center gap-4'>
          <PlateAvatar
            initials={plate}
            size='lg'
            className='transition-transform duration-500 group-hover:rotate-12 motion-reduce:group-hover:rotate-0'
          />
          <div className='flex min-w-0 flex-col gap-0.5'>
            <h2 className='line-clamp-2 text-lg! leading-snug! font-extrabold! tracking-tight break-words'>
              {title}
            </h2>
            <p className='truncate text-sm text-muted-foreground'>{subtitle}</p>
          </div>
        </div>
      </header>
      <TicketDivider />
      <div className='flex flex-col gap-2 px-5 py-2 text-sm'>{children}</div>
      <dl className='mx-3 mt-auto mb-3 flex justify-between gap-4 rounded-2xl bg-ink px-4 py-3 text-ink-foreground'>
        {footer.map(item => (
          <div key={item.label} className='flex min-w-0 flex-col not-first:last:text-right'>
            <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>
              {item.label}
            </dt>
            <dd className='font-ticket truncate text-sm text-accent'>{item.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
