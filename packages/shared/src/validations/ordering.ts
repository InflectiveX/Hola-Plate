import { z } from 'zod'

import { FIELD_LIMITS } from '@hola/shared/constants/field-limits'
import { ORDER_STATUS_KEYS, TABLE_STATUS_KEYS } from '@hola/shared/constants/ordering'
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@hola/shared/constants/pagination'

export const diningTableSchema = z.object({
  id: z.uuid(),
  number: z.number(),
  seats: z.number(),
  area: z.string(),
  status: z.enum(TABLE_STATUS_KEYS),
  qrToken: z.string(),
  billRequestedAt: z.string().nullable(),
  openTotalCents: z.number()
})

export const diningTableListSchema = z.array(diningTableSchema)

export const orderSchema = z.object({
  id: z.uuid(),
  tableNumber: z.number(),
  status: z.enum(ORDER_STATUS_KEYS),
  note: z.string(),
  totalCents: z.number(),
  createdAt: z.string(),
  isMine: z.boolean(),
  items: z.array(
    z.object({
      name: z.string(),
      unitPriceCents: z.number(),
      quantity: z.number(),
      note: z.string()
    })
  )
})

export const orderPageSchema = z.object({
  items: z.array(orderSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number()
})

export const billSchema = z.object({
  tableNumber: z.number(),
  totalCents: z.number(),
  canPay: z.boolean(),
  orders: z.array(orderSchema)
})

export const joinedTableSchema = z.object({
  sessionToken: z.string(),
  tableNumber: z.number(),
  restaurantName: z.string(),
  slug: z.string()
})

export const tableVisitSchema = z.object({
  tableNumber: z.number(),
  isClosed: z.boolean(),
  isBillRequested: z.boolean(),
  totalCents: z.number(),
  orders: z.array(orderSchema)
})

const pageFields = {
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce
    .number()
    .refine(size => PAGE_SIZE_OPTIONS.some(option => option === size))
    .catch(DEFAULT_PAGE_SIZE)
}

export const tableFiltersSchema = z.object({
  search: z.string().trim().max(FIELD_LIMITS.NAME).catch(''),
  status: z.enum(['', ...TABLE_STATUS_KEYS]).catch(''),
  ...pageFields
})

export const orderFiltersSchema = z.object({
  status: z.enum(['', ...ORDER_STATUS_KEYS]).catch(''),
  table: z
    .string()
    .regex(/^\d{0,3}$/)
    .catch(''),
  ...pageFields
})

const wholeNumber = (max: number) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, 'Enter a whole number')
    .refine(value => Number(value) >= 1 && Number(value) <= max, `Enter 1 to ${max}`)

export const tableFormSchema = z.object({
  number: wholeNumber(999),
  seats: wholeNumber(50),
  area: z.string().trim().max(FIELD_LIMITS.NAME, 'Use 50 characters or fewer')
})

export const paymentFormSchema = z
  .object({
    discount: z
      .string()
      .trim()
      .regex(/^(\d+(\.\d{1,2})?)?$/, 'Enter an amount like 5.00'),
    discountReason: z.string().trim().max(FIELD_LIMITS.DESCRIPTION, 'Use 150 characters or fewer')
  })
  .refine(value => !Number(value.discount) || value.discountReason !== '', {
    message: 'Say why the discount is given',
    path: ['discountReason']
  })

export const visitListSchema = z.array(
  z.object({
    id: z.uuid(),
    date: z.string(),
    restaurantName: z.string(),
    slug: z.string(),
    totalCents: z.number(),
    dishes: z.array(z.string())
  })
)

export const favouriteListSchema = z.array(
  z.object({
    itemSlug: z.string(),
    name: z.string(),
    priceCents: z.number().nullable(),
    restaurantSlug: z.string(),
    restaurantName: z.string()
  })
)

const countSchema = z.object({ name: z.string(), total: z.number() })

export const analyticsSchema = z.object({
  menuViews: z.number(),
  qrScans: z.number(),
  dishViews: z.number(),
  days: z.array(
    z.object({
      day: z.string(),
      menuViews: z.number(),
      qrScans: z.number(),
      dishViews: z.number(),
      revenueCents: z.number()
    })
  ),
  topDishes: z.array(countSchema),
  sales: z
    .object({
      visits: z.number(),
      revenueCents: z.number(),
      bestSellers: z.array(countSchema)
    })
    .nullable()
})
