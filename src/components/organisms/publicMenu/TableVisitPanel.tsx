import { ORDER_STATUS, type TableVisitDto } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { StatusPill } from '@/components/molecules/dashboard'
import { OrderLines } from '@/components/molecules/service'
import { ORDER_STATUS_INFO_KEYS } from '@/lib/constants/payment'
import { formatPrice } from '@/lib/utils/formatPrice'
import type { CartLine } from '@/types/ordering'

interface TableVisitPanelProps {
  visit: TableVisitDto
  cart: readonly CartLine[]
  cartTotalCents: number
  isSending: boolean
  onSend: () => void
  onRemove: (index: number) => void
  onCancel: (orderId: string) => void
  onRequestBill: () => void
}

export function TableVisitPanel({
  visit,
  cart,
  cartTotalCents,
  isSending,
  onSend,
  onRemove,
  onCancel,
  onRequestBill
}: TableVisitPanelProps) {
  return (
    <section aria-label='Your table' className='mx-auto flex max-w-3xl flex-col gap-4 p-4 font-app'>
      {cart.length > 0 && (
        <div className='flex flex-col gap-2 rounded-2xl border-2 border-stone-900 bg-white p-4'>
          <h2 className='text-lg! font-extrabold!'>Not sent yet</h2>
          <ul className='flex flex-col gap-1.5 text-sm'>
            {cart.map((line, index) => (
              <li key={`${line.itemSlug}-${line.note}`} className='flex justify-between gap-3'>
                <span>
                  {line.quantity} × {line.name}
                  {line.note && <em className='block text-xs'>{line.note}</em>}
                </span>
                <button
                  type='button'
                  aria-label={`Remove ${line.name}`}
                  onClick={() => onRemove(index)}
                  className='cursor-pointer text-sm! underline'>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <ActionButton isLoading={isSending} onClick={onSend}>
            Send order · {formatPrice(cartTotalCents)}
          </ActionButton>
        </div>
      )}
      {visit.orders.map(order => (
        <article
          key={order.id}
          className='flex flex-col gap-2 rounded-2xl bg-white p-4 text-sm shadow-xs'>
          <div className='flex items-center justify-between gap-2'>
            <StatusPill {...ORDER_STATUS_INFO_KEYS[order.status]} />
            {order.isMine && order.status === ORDER_STATUS.PLACED && (
              <button
                type='button'
                onClick={() => onCancel(order.id)}
                className='cursor-pointer text-sm! text-destructive underline'>
                Cancel order
              </button>
            )}
          </div>
          <OrderLines order={order} />
        </article>
      ))}
      {visit.orders.length > 0 && (
        <div className='flex flex-col gap-3 rounded-2xl bg-stone-900 p-4 text-white'>
          <p className='flex justify-between text-lg font-extrabold'>
            <span>Table total</span>
            <span className='font-ticket'>{formatPrice(visit.totalCents)}</span>
          </p>
          {visit.isBillRequested ? (
            <p role='status'>The staff know you are ready to pay.</p>
          ) : (
            <ActionButton variant='outline' className='text-stone-900' onClick={onRequestBill}>
              Ask for the bill
            </ActionButton>
          )}
        </div>
      )}
    </section>
  )
}
