import type {
  CategoryDto,
  DishModelDto,
  MenuAccessDto,
  MenuFilters,
  MenuItemDto,
  MenuItemPageDto,
  MenuItemStatus
} from '@hola/shared'
import {
  categoryListSchema,
  dishModelSchema,
  menuAccessSchema,
  menuItemPageSchema,
  menuItemSchema
} from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'
import { toQueryString } from '@/lib/http/toQueryString'
import type { MenuItemRequest } from '@/types/menu'

export async function getMenuAccess(): Promise<MenuAccessDto> {
  return menuAccessSchema.parse(await apiClient('/menu/access'))
}

export async function getCategories(): Promise<CategoryDto[]> {
  return categoryListSchema.parse(await apiClient('/menu/categories'))
}

export async function createCategory(name: string): Promise<void> {
  await apiClient('/menu/categories', { method: 'POST', body: { name } })
}

export async function updateCategory({ id, name }: { id: string; name: string }): Promise<void> {
  await apiClient(`/menu/categories/${id}`, { method: 'PUT', body: { name } })
}

export async function deleteCategory(id: string): Promise<void> {
  await apiClient(`/menu/categories/${id}`, { method: 'DELETE' })
}

export async function getMenuItems(filters: MenuFilters): Promise<MenuItemPageDto> {
  return menuItemPageSchema.parse(await apiClient(`/menu/items?${toQueryString(filters)}`))
}

export async function saveMenuItem({
  id,
  item
}: {
  id?: string
  item: MenuItemRequest
}): Promise<MenuItemDto> {
  const path = id ? `/menu/items/${id}` : '/menu/items'
  const response = await apiClient(path, { method: id ? 'PUT' : 'POST', body: item })
  return menuItemSchema.parse(response)
}

export async function updateMenuItemStatus({
  id,
  status
}: {
  id: string
  status: MenuItemStatus
}): Promise<MenuItemDto> {
  const response = await apiClient(`/menu/items/${id}/status`, {
    method: 'PUT',
    body: { status }
  })
  return menuItemSchema.parse(response)
}

export async function updateMenuItemAvailability({
  id,
  isAvailable
}: {
  id: string
  isAvailable: boolean
}): Promise<MenuItemDto> {
  const response = await apiClient(`/menu/items/${id}/availability`, {
    method: 'PUT',
    body: { isAvailable }
  })
  return menuItemSchema.parse(response)
}

export async function updateCategoryOrder(ids: string[]): Promise<void> {
  await apiClient('/menu/categories/order', { method: 'PUT', body: { ids } })
}

export async function getDishModel(id: string): Promise<DishModelDto> {
  return dishModelSchema.parse(await apiClient(`/menu/items/${id}/model`))
}

export async function createDishModel({
  id,
  photo
}: {
  id: string
  photo: Blob
}): Promise<DishModelDto> {
  const response = await apiClient(`/menu/items/${id}/model`, { method: 'POST', body: photo })
  return dishModelSchema.parse(response)
}
