import type {
  RegistrationFilters,
  RegistrationPageDto,
  RejectRegistrationInput,
  RestaurantDto
} from '@hola/shared'
import { registrationPageSchema, restaurantSchema } from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'

export async function getRegistrations(filters: RegistrationFilters): Promise<RegistrationPageDto> {
  const entries = Object.entries(filters)
    .filter(([, value]) => value !== '')
    .map(([key, value]) => [key, String(value)])
  const query = new URLSearchParams(entries)
  return registrationPageSchema.parse(await apiClient(`/admin/restaurants?${query}`))
}

export async function getOwnRegistration(): Promise<RestaurantDto> {
  return restaurantSchema.parse(await apiClient('/restaurants/registration'))
}

export async function approveRegistration(id: string): Promise<RestaurantDto> {
  const response = await apiClient(`/admin/restaurants/${id}/approve`, { method: 'POST' })
  return restaurantSchema.parse(response)
}

export async function rejectRegistration({
  id,
  reason
}: RejectRegistrationInput & { id: string }): Promise<RestaurantDto> {
  const response = await apiClient(`/admin/restaurants/${id}/reject`, {
    method: 'POST',
    body: { reason }
  })
  return restaurantSchema.parse(response)
}
