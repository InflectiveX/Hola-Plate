import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@hola/shared/constants/pagination'
import { PRODUCT_KEYS } from '@hola/shared/constants/products'
import { RESTAURANT_STATUS_KEYS } from '@hola/shared/constants/restaurant-status'
import { registerRestaurantRequestSchema } from '@hola/shared/validations/auth'

export const restaurantSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  cuisine: z.string(),
  city: z.string(),
  phone: z.string(),
  product: z.enum(PRODUCT_KEYS),
  status: z.enum(RESTAURANT_STATUS_KEYS),
  statusReason: z.string().nullable(),
  createdAt: z.string()
})

export const registrationSchema = restaurantSchema.extend({
  ownerName: z.string(),
  ownerEmail: z.string()
})

export const registrationPageSchema = z.object({
  items: z.array(registrationSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number()
})

/** Search params of the admin list. Bad values fall back to their defaults. */
export const registrationFiltersSchema = z.object({
  status: z.enum(RESTAURANT_STATUS_KEYS).catch('PENDING_APPROVAL'),
  product: z.enum(['', ...PRODUCT_KEYS]).catch(''),
  search: z.string().trim().max(FIELD_LIMITS.NAME).catch(''),
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce
    .number()
    .refine(size => PAGE_SIZE_OPTIONS.some(option => option === size))
    .catch(DEFAULT_PAGE_SIZE)
})

export const rejectRegistrationSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(1, 'Say why, so the owner can fix it')
    .max(FIELD_LIMITS.DESCRIPTION, `Keep it under ${FIELD_LIMITS.DESCRIPTION} characters`)
})

/** What an owner can correct. Limits match registration. */
export const restaurantDetailsSchema = registerRestaurantRequestSchema
  .pick({ cuisine: true, city: true, phone: true, restaurantName: true })
  .transform(({ restaurantName, ...rest }) => ({ name: restaurantName, ...rest }))
