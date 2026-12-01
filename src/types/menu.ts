/** The request body for creating or updating a dish. */
export interface MenuItemRequest {
  categoryId: string | null
  name: string
  description: string
  priceCents: number | null
  calories: number | null
  prepMinutes: number | null
  allergens: string[]
  dietaryTags: string[]
}

export interface QrTarget {
  name: string
  slug: string
  url: string
}
