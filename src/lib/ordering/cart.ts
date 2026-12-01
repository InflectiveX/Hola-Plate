import type { CartLine } from '@/types/ordering'

const MAX_QUANTITY = 50

/** Adds a dish, merging with an identical line (same dish and note). */
export function addToCart(cart: readonly CartLine[], line: CartLine): CartLine[] {
  const index = cart.findIndex(item => item.itemSlug === line.itemSlug && item.note === line.note)
  if (index < 0) return [...cart, line]

  return cart.map((item, position) =>
    position === index
      ? { ...item, quantity: Math.min(item.quantity + line.quantity, MAX_QUANTITY) }
      : item
  )
}

export const cartTotal = (cart: readonly CartLine[]) =>
  cart.reduce((sum, line) => sum + line.priceCents * line.quantity, 0)

export const cartCount = (cart: readonly CartLine[]) =>
  cart.reduce((sum, line) => sum + line.quantity, 0)
