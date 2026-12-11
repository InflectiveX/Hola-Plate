import { type ChangeEvent, useState } from 'react'
import { Minus, Plus } from 'lucide-react'

import { FIELD_LIMITS, type PublicDishDto } from '@hola/shared'

import { TextInput } from '@/components/atoms'
import { formatPrice } from '@/lib/utils/formatPrice'
import type { CartLine } from '@/types/ordering'

interface AddToOrderProps {
  dish: PublicDishDto
  onAdd: (line: CartLine) => void
}

const STEP_CLASS =
  'flex size-10 cursor-pointer items-center justify-center rounded-full border border-stone-300'

export function AddToOrder({ dish, onAdd }: AddToOrderProps) {
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')

  if (!dish.isAvailable || dish.priceCents === null) return null

  const price = dish.priceCents

  return (
    <div className='flex flex-col gap-3'>
      <label htmlFor='dish-note' className='text-sm! font-semibold'>
        Note for the kitchen
      </label>
      <TextInput
        id='dish-note'
        value={note}
        placeholder='No onions'
        maxLength={FIELD_LIMITS.DESCRIPTION}
        onChange={(event: ChangeEvent<HTMLInputElement>) => setNote(event.target.value)}
      />
      <div className='flex items-center gap-3'>
        <button
          type='button'
          aria-label='One less'
          onClick={() => setQuantity(current => Math.max(current - 1, 1))}
          className={STEP_CLASS}>
          <Minus aria-hidden='true' className='size-4' />
        </button>
        <span className='font-ticket w-6 text-center'>{quantity}</span>
        <button
          type='button'
          aria-label='One more'
          onClick={() => setQuantity(current => Math.min(current + 1, 50))}
          className={STEP_CLASS}>
          <Plus aria-hidden='true' className='size-4' />
        </button>
        <button
          type='button'
          onClick={() =>
            onAdd({
              itemSlug: dish.slug,
              name: dish.name,
              priceCents: price,
              quantity,
              note: note.trim()
            })
          }
          className='h-11 flex-1 cursor-pointer rounded-xl bg-(--brand) text-sm! font-semibold text-white'>
          Add {formatPrice(price * quantity)}
        </button>
      </div>
    </div>
  )
}
