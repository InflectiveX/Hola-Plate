import { describe, expect, it } from 'vitest'

import { menuItemFormSchema } from '@hola/shared'

import { toMenuItemForm, toMenuItemRequest } from '@/lib/menu/menuForm'

const form = (changes: object) => ({ ...toMenuItemForm(), name: 'Crab Curry', ...changes })

describe('dish form', () => {
  it.each([
    ['12.5', 1250],
    ['0.29', 29],
    ['1850', 185000],
    ['', null]
  ])('turns the price "%s" into %s cents', (price, cents) => {
    expect(toMenuItemRequest(form({ price })).priceCents).toBe(cents)
  })

  it.each(['-1', '12.505', 'abc', '2000000'])('rejects the price "%s"', price => {
    expect(menuItemFormSchema.safeParse(form({ price })).success).toBe(false)
  })

  it('sends empty optional fields as null', () => {
    expect(toMenuItemRequest(form({}))).toMatchObject({
      categoryId: null,
      calories: null,
      prepMinutes: null
    })
  })
})
