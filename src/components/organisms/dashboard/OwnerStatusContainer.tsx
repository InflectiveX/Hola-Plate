import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'motion/react'

import { RESTAURANT_STATUS } from '@hola/shared'

import { cn } from '@/app/components/ui/utils'
import { ActionButton, PlateAvatar } from '@/components/atoms'
import { DetailList, StatusBadge, TicketDivider } from '@/components/molecules/dashboard'
import { EditRestaurantDialog } from '@/components/organisms/dashboard/EditRestaurantDialog'
import { FADE_UP } from '@/lib/constants/motion'
import { PRODUCT_LABELS, STATUS_INFO } from '@/lib/constants/restaurants'
import { ownRegistrationQuery } from '@/lib/restaurants/restaurantQueries'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import { getInitials } from '@/lib/utils/getInitials'

export function OwnerStatusContainer() {
  const { data, error, isFetching, refetch } = useQuery(ownRegistrationQuery)
  const [isEditing, setIsEditing] = useState(false)

  if (error) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }
  if (!data) {
    return (
      <div role='status' aria-label='Loading' className='h-80 animate-pulse rounded-3xl bg-muted' />
    )
  }

  const { title, message, tint } = STATUS_INFO[data.status]
  const isRejected = data.status === RESTAURANT_STATUS.REJECTED
  const details = [
    { label: 'Product', value: PRODUCT_LABELS[data.product] },
    { label: 'Cuisine', value: data.cuisine },
    { label: 'City', value: data.city },
    { label: 'Phone', value: data.phone }
  ]
  if (data.statusReason) details.push({ label: 'Reason', value: data.statusReason })

  return (
    <motion.section
      variants={FADE_UP}
      initial='hidden'
      animate='visible'
      className='flex max-w-4xl flex-col rounded-3xl border border-border bg-card shadow-xs'>
      <div
        className={cn(
          'flex flex-wrap items-center gap-5 rounded-t-3xl bg-linear-to-b to-transparent p-6 pb-3',
          tint
        )}>
        <PlateAvatar initials={getInitials(data.name)} size='lg' />
        <div className='flex min-w-0 flex-1 flex-col'>
          <h2 className='text-2xl! font-extrabold! tracking-tight break-words'>{data.name}</h2>
          <p className='font-semibold'>{title}</p>
          <p className='text-sm text-muted-foreground'>{message}</p>
        </div>
        <StatusBadge status={data.status} />
      </div>
      <TicketDivider />
      <div className='flex flex-col gap-5 p-6 pt-3'>
        <DetailList items={details} />
        <div className='flex flex-wrap gap-3'>
          {data.status !== RESTAURANT_STATUS.SUSPENDED && (
            <ActionButton className='w-52' onClick={() => setIsEditing(true)}>
              {isRejected ? 'Fix and resubmit' : 'Edit details'}
            </ActionButton>
          )}
          <ActionButton
            variant='outline'
            className='w-44'
            isLoading={isFetching}
            onClick={() => void refetch()}>
            Check status
          </ActionButton>
        </div>
      </div>
      {isEditing && (
        <EditRestaurantDialog
          restaurant={data}
          submitLabel={isRejected ? 'Resubmit for approval' : 'Save details'}
          onClose={() => setIsEditing(false)}
        />
      )}
    </motion.section>
  )
}
