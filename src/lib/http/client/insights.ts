import type { AnalyticsDto, FavouriteDto, VisitDto } from '@hola/shared'
import { analyticsSchema, favouriteListSchema, visitListSchema } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'

export async function getVisits(): Promise<VisitDto[]> {
  return visitListSchema.parse(await apiClient('/account/visits'))
}

export async function getFavourites(): Promise<FavouriteDto[]> {
  return favouriteListSchema.parse(await apiClient('/account/favourites'))
}

export async function updateFavourite({
  restaurantSlug,
  itemSlug,
  isSaved
}: {
  restaurantSlug: string
  itemSlug: string
  isSaved: boolean
}) {
  const path = `/account/favourites/${restaurantSlug}/${itemSlug}`
  await apiClient(path, { method: isSaved ? 'PUT' : 'DELETE' })
}

export async function getAnalytics(days: number): Promise<AnalyticsDto> {
  return analyticsSchema.parse(await apiClient(`/analytics/summary?days=${days}`))
}

export async function createMenuEvent({
  slug,
  kind,
  itemSlug = ''
}: {
  slug: string
  kind: 'MENU_VIEW' | 'QR_SCAN' | 'DISH_VIEW'
  itemSlug?: string
}) {
  await apiClient(`/public/menus/${encodeURIComponent(slug)}/events`, {
    method: 'POST',
    isPublic: true,
    body: { kind, itemSlug }
  })
}
