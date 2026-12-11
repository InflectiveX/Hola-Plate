import type { DiningTableDto } from '@hola/shared'

export interface OrderLineRequest {
  itemSlug: string
  quantity: number
  note: string
}

export interface CartLine extends OrderLineRequest {
  name: string
  priceCents: number
}

export interface TableRequest {
  number: number
  seats: number
  area: string
}

export interface PaymentRequest {
  method: 'CASH' | 'CARD'
  discountCents: number
  discountReason: string
}

export type TableDialog =
  | { kind: 'add' }
  | { kind: 'edit' | 'bill' | 'code' | 'delete' | 'new-code'; table: DiningTableDto }
