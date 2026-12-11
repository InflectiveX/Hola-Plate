import { useQuery } from '@tanstack/react-query'

import { ORDER_STATUS, type OrderStatus } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { OrderLines } from '@/components/molecules/service'
import { useSession } from '@/lib/auth/sessionQuery'
import { ORDER_MOVES } from '@/lib/constants/ordering'
import { updateOrderStatus } from '@/lib/http/client/ordering'
import { ordersQuery, useOrderingMutation } from '@/lib/ordering/orderingQueries'
import { minutesSince } from '@/lib/utils/formatDate'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const KITCHEN = { status: 'KITCHEN', table: '', page: 1, pageSize: 100 }
const LATE_MINUTES = 20
const COLUMNS: readonly { status: OrderStatus; title: string }[] = [
  { status: ORDER_STATUS.ACCEPTED, title: 'To cook' },
  { status: ORDER_STATUS.PREPARING, title: 'Cooking' },
  { status: ORDER_STATUS.READY, title: 'Ready to serve' }
]

export function KitchenBoard() {
  const { data: user } = useSession()
  const { data, error } = useQuery(ordersQuery(KITCHEN))
  const move = useOrderingMutation(updateOrderStatus, 'Order updated')

  if (error && !data) {
    return (
      <p role='alert' className='text-destructive'>
        {getErrorMessage(error)}
      </p>
    )
  }

  return (
    <div className='grid gap-4 lg:grid-cols-3'>
      {COLUMNS.map(column => {
        const orders = (data?.items ?? []).filter(order => order.status === column.status)
        return (
          <section
            key={column.status}
            aria-label={column.title}
            className='flex flex-col gap-3 rounded-3xl bg-ink p-3 text-ink-foreground'>
            <h2 className='flex justify-between px-2 pt-1 text-base! font-extrabold!'>
              {column.title}
              <span className='font-ticket text-accent'>{orders.length}</span>
            </h2>
            {orders.map(order => {
              const waiting = minutesSince(order.createdAt)
              const actions = ORDER_MOVES[order.status].filter(
                option => user && option.roles.includes(user.role)
              )
              return (
                <article
                  key={order.id}
                  className='flex flex-col gap-3 rounded-2xl bg-card p-4 text-foreground'>
                  <header className='flex items-center justify-between'>
                    <h3 className='font-extrabold!'>Table {order.tableNumber}</h3>
                    <span
                      className={
                        waiting >= LATE_MINUTES
                          ? 'font-ticket rounded-full bg-destructive px-2 py-0.5 text-xs text-destructive-foreground'
                          : 'font-ticket text-xs text-muted-foreground'
                      }>
                      {waiting} min
                    </span>
                  </header>
                  <OrderLines order={order} showPrices={false} />
                  {actions
                    .filter(option => option.to !== ORDER_STATUS.CANCELLED)
                    .map(option => (
                      <ActionButton
                        key={option.to}
                        onClick={() => move.mutate({ id: order.id, status: option.to })}>
                        {option.label}
                      </ActionButton>
                    ))}
                </article>
              )
            })}
            {orders.length === 0 && (
              <p className='px-2 py-6 text-center text-sm text-ink-foreground/55'>Nothing here.</p>
            )}
          </section>
        )
      })}
    </div>
  )
}
