import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'

import type { OrderDto } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { StatusPill, TicketCard } from '@/components/molecules/dashboard'
import { OrderLines } from '@/components/molecules/service'
import { NewOrderDialog } from '@/components/organisms/service/NewOrderDialog'
import { ListScreen } from '@/components/shared'
import { useSession } from '@/lib/auth/sessionQuery'
import { ORDER_STATUS_INFO, TABLE_ROLES } from '@/lib/constants/ordering'
import { ORDER_COLUMNS, ORDER_FILTER_FIELDS } from '@/lib/ordering/orderColumns'
import { ordersQuery } from '@/lib/ordering/orderingQueries'
import { useOrderFilters } from '@/lib/ordering/useListFilters'
import { useOrderActions } from '@/lib/ordering/useOrderActions'
import { formatTime } from '@/lib/utils/formatDate'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const getRowId = (order: OrderDto) => order.id
const getRowLabel = (order: OrderDto) => `table ${order.tableNumber} order`

export function OrdersContainer() {
  const controls = useOrderFilters()
  const { data: user } = useSession()
  const { filters } = controls
  const { data, error, isPending } = useQuery(
    ordersQuery({ ...filters, status: filters.status ?? '', table: filters.table ?? '' })
  )
  const getRowActions = useOrderActions(user?.role)
  const [isAdding, setIsAdding] = useState(false)

  const renderCard = (order: OrderDto, menu: React.ReactNode) => {
    const status = ORDER_STATUS_INFO[order.status]
    return (
      <TicketCard
        plate={String(order.tableNumber)}
        title={`Table ${order.tableNumber}`}
        subtitle={`Placed ${formatTime(order.createdAt)}`}
        badge={<StatusPill label={status.label} className={status.badge} />}
        menu={menu}
        tint={status.tint}
        footer={[
          { label: 'Dishes', value: String(order.items.length) },
          { label: 'Total', value: formatPrice(order.totalCents) }
        ]}>
        <OrderLines order={order} showPrices={false} />
      </TicketCard>
    )
  }

  if (error && !data) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }

  return (
    <div className='flex flex-col gap-4'>
      {user && TABLE_ROLES.order.includes(user.role) && (
        <div className='flex justify-end'>
          <ActionButton className='w-44' onClick={() => setIsAdding(true)}>
            <span className='flex items-center gap-2'>
              <Plus aria-hidden='true' className='size-4' />
              New order
            </span>
          </ActionButton>
        </div>
      )}
      <ListScreen
        label='Orders'
        controls={controls}
        fields={ORDER_FILTER_FIELDS}
        columns={ORDER_COLUMNS}
        rows={data?.items ?? []}
        total={data?.total ?? 0}
        getRowId={getRowId}
        getRowLabel={getRowLabel}
        getRowActions={getRowActions}
        renderCard={renderCard}
        isLoading={isPending}
        emptyMessage='No orders here.'
      />
      {isAdding && <NewOrderDialog onClose={() => setIsAdding(false)} />}
    </div>
  )
}
