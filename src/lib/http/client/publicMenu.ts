import type { PublicMenuResponseDto, PublicMenuSettings } from '@hola/shared'
import { publicMenuResponseSchema, publicMenuSchema } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'

const settingsSchema = publicMenuSchema.shape.settings

export async function getPublicMenu(slug: string): Promise<PublicMenuResponseDto> {
  const path = `/public/menus/${encodeURIComponent(slug)}`
  return publicMenuResponseSchema.parse(await apiClient(path, { isPublic: true }))
}

export async function getPublicMenuSettings(): Promise<PublicMenuSettings> {
  return settingsSchema.parse(await apiClient('/restaurant/public-menu'))
}

export async function updatePublicMenuSettings(
  settings: PublicMenuSettings
): Promise<PublicMenuSettings> {
  const response = await apiClient('/restaurant/public-menu', { method: 'PUT', body: settings })
  return settingsSchema.parse(response)
}
