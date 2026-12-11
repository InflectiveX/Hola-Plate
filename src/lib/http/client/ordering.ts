import type {
  BillDto,
  DiningTableDto,
  JoinedTableDto,
  OrderFilters,
  OrderPageDto,
  OrderStatus,
  TableStatus,
  TableVisitDto
} from '@hola/shared'
import {
  billSchema,
  diningTableListSchema,
  joinedTableSchema,
  orderPageSchema,
  tableVisitSchema
} from '@hola/shared'

import { apiClient } from '@/lib/http/apiClient'
import { toQueryString } from '@/lib/http/toQueryString'
import type { OrderLineRequest, PaymentRequest, TableRequest } from '@/types/ordering'

// The API rejects unknown fields, and a cart line also carries a name and price.
const toOrderLine = ({ itemSlug, quantity, note }: OrderLineRequest) => ({
  itemSlug,
  quantity,
  note
})

const withSession = (sessionToken: string) => ({ 'X-Table-Session': sessionToken })

export async function getTables(): Promise<DiningTableDto[]> {
  return diningTableListSchema.parse(await apiClient('/tables'))
}

export async function saveTable({ id, table }: { id?: string; table: TableRequest }) {
  const path = id ? `/tables/${id}` : '/tables'
  await apiClient(path, { method: id ? 'PUT' : 'POST', body: table })
}

export async function deleteTable(id: string) {
  await apiClient(`/tables/${id}`, { method: 'DELETE' })
}

export async function regenerateTableCode(id: string) {
  await apiClient(`/tables/${id}/qr`, { method: 'POST' })
}

export async function updateTableStatus({ id, status }: { id: string; status: TableStatus }) {
  await apiClient(`/tables/${id}/status`, { method: 'PUT', body: { status } })
}

export async function getBill(tableId: string): Promise<BillDto> {
  return billSchema.parse(await apiClient(`/tables/${tableId}/bill`))
}

export async function createPayment({ id, payment }: { id: string; payment: PaymentRequest }) {
  await apiClient(`/tables/${id}/payment`, { method: 'POST', body: payment })
}

export async function getOrders(
  filters: Omit<OrderFilters, 'status'> & { status: string }
): Promise<OrderPageDto> {
  return orderPageSchema.parse(await apiClient(`/orders?${toQueryString(filters)}`))
}

export async function createStaffOrder(input: { tableId: string; items: OrderLineRequest[] }) {
  await apiClient('/orders', { method: 'POST', body: { ...input, note: '' } })
}

export async function updateOrderStatus({ id, status }: { id: string; status: OrderStatus }) {
  await apiClient(`/orders/${id}/status`, { method: 'PUT', body: { status } })
}

/** Sends the diner's token when signed in, so the visit reaches their history. */
export async function createTableSession(qrToken: string): Promise<JoinedTableDto> {
  const path = `/public/tables/${encodeURIComponent(qrToken)}/join`
  return joinedTableSchema.parse(await apiClient(path, { method: 'POST' }))
}

export async function getTableVisit(sessionToken: string): Promise<TableVisitDto> {
  const response = await apiClient('/public/session', {
    isPublic: true,
    headers: withSession(sessionToken)
  })
  return tableVisitSchema.parse(response)
}

export async function createGuestOrder({
  sessionToken,
  items,
  note
}: {
  sessionToken: string
  items: OrderLineRequest[]
  note: string
}) {
  await apiClient('/public/orders', {
    method: 'POST',
    isPublic: true,
    headers: withSession(sessionToken),
    body: { items: items.map(toOrderLine), note }
  })
}

export async function cancelGuestOrder({ sessionToken, id }: { sessionToken: string; id: string }) {
  await apiClient(`/public/orders/${id}/cancel`, {
    method: 'POST',
    isPublic: true,
    headers: withSession(sessionToken)
  })
}

export async function createBillRequest(sessionToken: string) {
  await apiClient('/public/session/bill', {
    method: 'POST',
    isPublic: true,
    headers: withSession(sessionToken)
  })
}
