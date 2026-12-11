import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'
import {
  ALLERGENS,
  DIETARY_TAGS,
  MENU_ITEM_STATUS_KEYS,
  MENU_LIMITS
} from '@hola/shared/constants/menu'
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@hola/shared/constants/pagination'

export const categorySchema = z.object({
  id: z.uuid(),
  name: z.string(),
  itemCount: z.number()
})

export const categoryListSchema = z.array(categorySchema)

export const menuAccessSchema = z.object({
  canWrite: z.boolean(),
  canPublish: z.boolean(),
  canToggleAvailability: z.boolean(),
  hasTableService: z.boolean(),
  canUploadModel: z.boolean()
})

export const menuItemSchema = z.object({
  slug: z.string(),
  id: z.uuid(),
  categoryId: z.uuid().nullable(),
  categoryName: z.string().nullable(),
  name: z.string(),
  description: z.string(),
  priceCents: z.number().nullable(),
  status: z.enum(MENU_ITEM_STATUS_KEYS),
  isAvailable: z.boolean(),
  calories: z.number().nullable(),
  prepMinutes: z.number().nullable(),
  allergens: z.array(z.string()),
  dietaryTags: z.array(z.string()),
  updatedAt: z.string()
})

export const dishModelSchema = z.object({
  status: z.enum(['NONE', 'PROCESSING', 'READY', 'FAILED']),
  progress: z.number(),
  modelUrl: z.string().nullable()
})

export type DishModelDto = z.infer<typeof dishModelSchema>

export const menuItemPageSchema = z.object({
  items: z.array(menuItemSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number()
})

/** Search params of the dish list. Bad values fall back to their defaults. */
export const menuFiltersSchema = z.object({
  search: z.string().trim().max(FIELD_LIMITS.NAME).catch(''),
  categoryId: z.union([z.uuid(), z.literal('')]).catch(''),
  status: z.enum(['', ...MENU_ITEM_STATUS_KEYS]).catch(''),
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce
    .number()
    .refine(size => PAGE_SIZE_OPTIONS.some(option => option === size))
    .catch(DEFAULT_PAGE_SIZE)
})

export const categoryInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Enter a category name')
    .max(FIELD_LIMITS.NAME, `Keep it under ${FIELD_LIMITS.NAME} characters`)
})

/** An optional number typed into a text box. */
const optionalNumber = (pattern: RegExp, max: number, message: string) =>
  z
    .string()
    .trim()
    .refine(value => value === '' || (pattern.test(value) && Number(value) <= max), message)

export const menuItemFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Enter the dish name')
    .max(FIELD_LIMITS.NAME, `Keep it under ${FIELD_LIMITS.NAME} characters`),
  description: z
    .string()
    .trim()
    .max(FIELD_LIMITS.DESCRIPTION, `Keep it under ${FIELD_LIMITS.DESCRIPTION} characters`),
  categoryId: z.string(),
  price: optionalNumber(/^\d+(\.\d{1,2})?$/, MENU_LIMITS.PRICE_MAX, 'Enter a price like 12.50'),
  calories: optionalNumber(/^\d+$/, MENU_LIMITS.CALORIES_MAX, 'Enter a whole number'),
  prepMinutes: optionalNumber(/^\d+$/, MENU_LIMITS.PREP_MINUTES_MAX, 'Enter whole minutes'),
  allergens: z.array(z.enum(ALLERGENS)),
  dietaryTags: z.array(z.enum(DIETARY_TAGS))
})
