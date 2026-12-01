import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Minus, Plus } from 'lucide-react'

import { MENU_ITEM_STATUS, TABLE_STATUS } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton, SelectInput } from '@/components/atoms'
import { createStaffOrder } from '@/lib/http/client/ordering'
import { menuItemsQuery } from '@/lib/menu/menuQueries'
import { tablesQuery, useOrderingMutation } from '@/lib/ordering/orderingQueries'
import { formatPrice } from '@/lib/utils/formatPrice'

interface NewOrderDialogProps {
  onClose: () => void
}

const ORDERABLE = {
  search: '',
  categoryId: '',
  status: MENU_ITEM_STATUS.PUBLISHED,
  page: 1,
  pageSize: 100
}

export function NewOrderDialog({ onClose }: NewOrderDialogProps) {
  const { data: tables = [] } = useQuery(tablesQuery)
  const { data: menu } = useQuery(menuItemsQuery(ORDERABLE))
  const [tableId, setTableId] = useState('')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const send = useOrderingMutation(createStaffOrder, 'Order placed')
  const dishes = (menu?.items ?? []).filter(dish => dish.isAvailable)
  const items = Object.entries(quantities)
    .filter(([, quantity]) => quantity > 0)
    .map(([itemSlug, quantity]) => ({ itemSlug, quantity, note: '' }))
  const options = [
    { value: '', label: 'Choose a table' },
    ...tables
      .filter(table => table.status !== TABLE_STATUS.CLEANING)
      .map(table => ({ value: table.id, label: `Table ${table.number}` }))
  ]

  const change = (slug: string, step: number) =>
    setQuantities(current => ({
      ...current,
      [slug]: Math.min(Math.max((current[slug] ?? 0) + step, 0), 50)
    }))

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='max-h-[90dvh] overflow-y-auto rounded-3xl bg-card font-app'>
        <DialogTitle>New order</DialogTitle>
        <DialogDescription>For guests who order with you.</DialogDescription>
        <label htmlFor='order-table' className='text-sm! font-semibold'>
          Table
        </label>
        <SelectInput id='order-table' value={tableId} options={options} onChange={setTableId} />
        <ul className='flex flex-col gap-2'>
          {dishes.map(dish => (
            <li key={dish.id} className='flex items-center gap-3 text-sm'>
              <span className='min-w-0 flex-1'>
                <span className='font-semibold'>{dish.name}</span>
                <span className='ml-2 text-muted-foreground'>{formatPrice(dish.priceCents)}</span>
              </span>
              <button
                type='button'
                aria-label={`One less ${dish.name}`}
                onClick={() => change(dish.slug, -1)}
                className='flex size-9 cursor-pointer items-center justify-center rounded-full border border-border'>
                <Minus aria-hidden='true' className='size-4' />
              </button>
              <span className='font-ticket w-6 text-center'>{quantities[dish.slug] ?? 0}</span>
              <button
                type='button'
                aria-label={`One more ${dish.name}`}
                onClick={() => change(dish.slug, 1)}
                className='flex size-9 cursor-pointer items-center justify-center rounded-full border border-border'>
                <Plus aria-hidden='true' className='size-4' />
              </button>
            </li>
          ))}
        </ul>
        {dishes.length === 0 && <p>Publish a dish before taking orders.</p>}
        {tableId && items.length > 0 && (
          <ActionButton
            isLoading={send.isPending}
            onClick={() => send.mutate({ tableId, items }, { onSuccess: onClose })}>
            Place order
          </ActionButton>
        )}
      </DialogContent>
    </Dialog>
  )
}
