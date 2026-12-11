import type { z } from 'zod'

import type {
  analyticsSchema,
  billSchema,
  diningTableSchema,
  favouriteListSchema,
  joinedTableSchema,
  orderFiltersSchema,
  orderPageSchema,
  orderSchema,
  paymentFormSchema,
  tableFiltersSchema,
  tableFormSchema,
  tableVisitSchema,
  visitListSchema
} from '@hola/shared/validations/ordering'

export type DiningTableDto = z.infer<typeof diningTableSchema>
export type OrderDto = z.infer<typeof orderSchema>
export type OrderPageDto = z.infer<typeof orderPageSchema>
export type BillDto = z.infer<typeof billSchema>
export type JoinedTableDto = z.infer<typeof joinedTableSchema>
export type TableVisitDto = z.infer<typeof tableVisitSchema>
export type TableFilters = z.infer<typeof tableFiltersSchema>
export type OrderFilters = z.infer<typeof orderFiltersSchema>
export type TableFormInput = z.infer<typeof tableFormSchema>
export type PaymentFormInput = z.infer<typeof paymentFormSchema>
export type VisitDto = z.infer<typeof visitListSchema>[number]
export type FavouriteDto = z.infer<typeof favouriteListSchema>[number]
export type AnalyticsDto = z.infer<typeof analyticsSchema>
