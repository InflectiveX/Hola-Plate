import type { OrderDto } from '@hola/shared'

import { formatPrice } from '@/lib/utils/formatPrice'

interface OrderLinesProps {
  order: OrderDto
  showPrices?: boolean
}

export function OrderLines({ order, showPrices = true }: OrderLinesProps) {
  return (
    <div className='flex flex-col gap-1.5'>
      <ul className='flex flex-col gap-1'>
        {order.items.map(item => (
          <li key={`${item.name}-${item.note}`} className='flex justify-between gap-3'>
            <span className='min-w-0'>
              <span className='font-semibold'>{item.quantity} × </span>
              {item.name}
              {item.note && <em className='block text-xs text-destructive'>{item.note}</em>}
            </span>
            {showPrices && (
              <span className='font-ticket whitespace-nowrap'>
                {formatPrice(item.quantity * item.unitPriceCents)}
              </span>
            )}
          </li>
        ))}
      </ul>
      {order.note && <p className='text-xs text-muted-foreground'>Note: {order.note}</p>}
    </div>
  )
}
