import { useState } from 'react'
import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { type JoinedTableDto, joinedTableSchema } from '@hola/shared'

import { sessionQuery } from '@/lib/auth/sessionQuery'
import { POLL_MS } from '@/lib/constants/ordering'
import { STALE_TIME } from '@/lib/constants/query'
import { ApiError } from '@/lib/http/ApiError'
import {
  cancelGuestOrder,
  createBillRequest,
  createGuestOrder,
  createTableSession,
  getTableVisit
} from '@/lib/http/client/ordering'
import { orderingKeys } from '@/lib/http/queryKeys'
import { addToCart } from '@/lib/ordering/cart'
import { queryClient } from '@/lib/queryClient'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { CartLine } from '@/types/ordering'

const storageKey = (token: string) => `holoplate:table:${token}`

function readStored(token: string): JoinedTableDto | null {
  try {
    const raw = window.localStorage.getItem(storageKey(token))
    return raw ? joinedTableSchema.parse(JSON.parse(raw)) : null
  } catch {
    // Unreadable or blocked storage just means joining again.
    return null
  }
}

function store(token: string, joined: JoinedTableDto | null) {
  try {
    if (joined) window.localStorage.setItem(storageKey(token), JSON.stringify(joined))
    else window.localStorage.removeItem(storageKey(token))
  } catch {
    // Without storage, a reload joins again.
  }
}

const isSessionOver = (error: unknown) => error instanceof ApiError && error.statusCode === 401

/** Joins the table once per phone, then reuses that session. */
const joinQuery = (token: string) =>
  queryOptions({
    queryKey: orderingKeys.join(token),
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const stored = readStored(token)
      if (stored) return stored
      // Restores a diner's sign-in first, so the visit reaches their history.
      await queryClient.ensureQueryData(sessionQuery).catch(() => null)
      const joined = await createTableSession(token)
      store(token, joined)
      return joined
    }
  })

export function useTableVisit(token: string) {
  const client = useQueryClient()
  const [cart, setCart] = useState<CartLine[]>([])
  const join = useQuery(joinQuery(token))
  const sessionToken = join.data?.sessionToken ?? ''
  const visit = useQuery({
    queryKey: orderingKeys.visit(sessionToken),
    queryFn: () => getTableVisit(sessionToken),
    enabled: Boolean(sessionToken),
    staleTime: STALE_TIME.REALTIME,
    refetchInterval: POLL_MS,
    retry: false
  })
  const refresh = () => client.invalidateQueries({ queryKey: orderingKeys.visit(sessionToken) })
  const showError = (error: unknown) => {
    toast.error(getErrorMessage(error))
  }

  const send = useMutation({
    mutationFn: createGuestOrder,
    onSuccess: () => {
      setCart([])
      toast.success('Order sent to the restaurant')
      return refresh()
    },
    onError: showError
  })
  const cancel = useMutation({
    mutationFn: cancelGuestOrder,
    onSuccess: refresh,
    onError: showError
  })
  const bill = useMutation({
    mutationFn: createBillRequest,
    onSuccess: refresh,
    onError: showError
  })

  return {
    joined: join.data,
    visit: visit.data,
    // A dropped refresh keeps the last screen; only an ended session replaces it.
    error: join.error ?? (!visit.data || isSessionOver(visit.error) ? visit.error : null),
    cart,
    add: (line: CartLine) => setCart(current => addToCart(current, line)),
    removeLine: (index: number) =>
      setCart(current => current.filter((_line, position) => position !== index)),
    send: () => send.mutate({ sessionToken, items: cart, note: '' }),
    isSending: send.isPending,
    cancel: (id: string) => cancel.mutate({ sessionToken, id }),
    requestBill: () => bill.mutate(sessionToken),
    startAgain: () => {
      store(token, null)
      return client.resetQueries({ queryKey: orderingKeys.join(token) })
    }
  }
}
