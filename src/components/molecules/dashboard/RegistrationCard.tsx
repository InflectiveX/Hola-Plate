import { Mail, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'

import type { RegistrationDto } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { PlateAvatar } from '@/components/atoms'
import { StatusBadge } from '@/components/molecules/dashboard/StatusBadge'
import { TicketDivider } from '@/components/molecules/dashboard/TicketDivider'
import { PRODUCT_LABELS, STATUS_INFO } from '@/lib/constants/restaurants'
import { formatDate } from '@/lib/utils/formatDate'
import { getInitials } from '@/lib/utils/getInitials'
import { getTicketNumber } from '@/lib/utils/getTicketNumber'

interface RegistrationCardProps {
  registration: RegistrationDto
  menu: ReactNode
}

/** A registration drawn as a kitchen order ticket. */
export function RegistrationCard({ registration, menu }: RegistrationCardProps) {
  const { id, name, cuisine, status, product, ownerName, ownerEmail, phone, city } = registration
  const contacts = [
    { label: 'Email', value: ownerEmail, icon: Mail },
    { label: 'Phone', value: phone, icon: Phone },
    { label: 'City', value: city, icon: MapPin }
  ]

  return (
    <article className='group flex w-full min-w-0 flex-col rounded-3xl border border-border bg-card shadow-[0_2px_6px_rgb(20_17_16/0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgb(107_18_18/0.16)] motion-reduce:hover:translate-y-0'>
      <header
        className={cn(
          'flex flex-col gap-4 rounded-t-3xl bg-linear-to-b to-transparent p-5 pb-2',
          STATUS_INFO[status].tint
        )}>
        <div className='flex items-center justify-between gap-2'>
          <span className='font-ticket text-xs font-semibold tracking-widest text-muted-foreground'>
            NO. {getTicketNumber(id)}
          </span>
          <div className='flex items-center gap-1'>
            <StatusBadge status={status} />
            <div className='-mr-2'>{menu}</div>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <PlateAvatar
            initials={getInitials(name)}
            size='lg'
            className='transition-transform duration-500 group-hover:rotate-12 motion-reduce:group-hover:rotate-0'
          />
          <div className='flex min-w-0 flex-col gap-0.5'>
            <h2
              title={name}
              className='line-clamp-2 text-lg! leading-snug! font-extrabold! tracking-tight break-words'>
              {name}
            </h2>
            <p title={cuisine} className='truncate text-sm text-muted-foreground'>
              {cuisine}
            </p>
          </div>
        </div>
      </header>

      <TicketDivider />

      <div className='flex flex-col gap-3 px-5 py-2'>
        <div className='flex flex-col'>
          <span className='text-[11px] font-semibold tracking-wider text-muted-foreground uppercase'>
            Owner
          </span>
          <span title={ownerName} className='truncate font-semibold'>
            {ownerName}
          </span>
        </div>
        <dl className='flex flex-col gap-1.5'>
          {contacts.map(({ label, value, icon: Icon }) => (
            <div key={label} className='flex items-center gap-2.5'>
              <dt className='flex shrink-0'>
                <Icon aria-hidden='true' className='size-3.5 text-primary' />
                <span className='sr-only'>{label}</span>
              </dt>
              <dd title={value} className='min-w-0 truncate text-sm text-muted-foreground'>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Pinned to the bottom so every ticket in a row ends on the same line. */}
      <dl className='mx-3 mt-auto mb-3 grid grid-cols-[1fr_auto] gap-3 rounded-2xl bg-ink px-4 py-3 text-ink-foreground'>
        <div className='flex min-w-0 flex-col'>
          <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>Product</dt>
          <dd className='truncate text-sm font-semibold'>{PRODUCT_LABELS[product]}</dd>
        </div>
        <div className='flex flex-col text-right'>
          <dt className='text-[11px] tracking-wider text-ink-foreground/55 uppercase'>
            Registered
          </dt>
          <dd className='font-ticket text-sm text-accent'>{formatDate(registration.createdAt)}</dd>
        </div>
      </dl>
    </article>
  )
}
