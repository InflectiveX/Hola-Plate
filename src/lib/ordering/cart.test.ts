import { describe, expect, it } from 'vitest'

import { addToCart, cartCount, cartTotal } from '@/lib/ordering/cart'

const line = { itemSlug: 'hoppers', name: 'Hoppers', priceCents: 450, quantity: 2, note: '' }

describe('cart', () => {
  it('merges the same dish and keeps different notes apart', () => {
    const cart = addToCart(addToCart([line], line), { ...line, note: 'spicy', quantity: 1 })

    expect(cart.map(item => item.quantity)).toEqual([4, 1])
    expect(cartTotal(cart)).toBe(2250)
    expect(cartCount(cart)).toBe(5)
  })

  it('never exceeds 50 of one line', () => {
    expect(addToCart([{ ...line, quantity: 49 }], line)[0].quantity).toBe(50)
  })
})
