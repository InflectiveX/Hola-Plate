import type { MenuItemDto, MenuItemFormInput } from '@hola/shared'

import type { MenuItemRequest } from '@/types/menu'

const toNumber = (value: string) => (value === '' ? null : Number(value))
const toText = (value: number | null) => (value === null ? '' : String(value))

/** Money travels as whole cents, so rounding never drifts. */
export function toMenuItemRequest(form: MenuItemFormInput): MenuItemRequest {
  const price = toNumber(form.price)

  return {
    name: form.name,
    description: form.description,
    categoryId: form.categoryId || null,
    priceCents: price === null ? null : Math.round(price * 100),
    calories: toNumber(form.calories),
    prepMinutes: toNumber(form.prepMinutes),
    allergens: form.allergens,
    dietaryTags: form.dietaryTags
  }
}

export function toMenuItemForm(item?: MenuItemDto): MenuItemFormInput {
  return {
    name: item?.name ?? '',
    description: item?.description ?? '',
    categoryId: item?.categoryId ?? '',
    price: item?.priceCents == null ? '' : (item.priceCents / 100).toFixed(2),
    calories: toText(item?.calories ?? null),
    prepMinutes: toText(item?.prepMinutes ?? null),
    allergens: (item?.allergens ?? []) as MenuItemFormInput['allergens'],
    dietaryTags: (item?.dietaryTags ?? []) as MenuItemFormInput['dietaryTags']
  }
}
