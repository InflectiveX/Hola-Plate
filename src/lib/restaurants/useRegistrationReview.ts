import { type QueryClient, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import type { RegistrationPageDto } from '@hola/shared'

import {
  approveRegistration,
  reactivateRegistration,
  rejectRegistration,
  suspendRegistration
} from '@/lib/http/client/restaurants'
import { restaurantKeys } from '@/lib/http/queryKeys'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

/** Removes the row at once and returns a function that puts it back. */
async function removeOptimistically(queryClient: QueryClient, id: string) {
  const queryKey = restaurantKeys.lists()
  await queryClient.cancelQueries({ queryKey })
  const previous = queryClient.getQueriesData<RegistrationPageDto>({ queryKey })

  queryClient.setQueriesData<RegistrationPageDto>({ queryKey }, page => {
    if (!page?.items.some(item => item.id === id)) return page
    return { ...page, total: page.total - 1, items: page.items.filter(item => item.id !== id) }
  })

  return () =>
    previous.forEach(([key, data]) => queryClient.setQueryData<RegistrationPageDto>(key, data))
}

export function useRegistrationReview() {
  const queryClient = useQueryClient()
  const refresh = () => queryClient.invalidateQueries({ queryKey: restaurantKeys.lists() })

  const handleError = <TInput>(error: unknown, _input: TInput, restore?: () => void) => {
    restore?.()
    toast.error(getErrorMessage(error))
    return refresh()
  }

  const approve = useMutation({
    mutationFn: approveRegistration,
    onMutate: id => removeOptimistically(queryClient, id),
    onSuccess: restaurant => {
      toast.success(`${restaurant.name} is approved`)
      return refresh()
    },
    onError: handleError
  })

  const reject = useMutation({
    mutationFn: rejectRegistration,
    onMutate: input => removeOptimistically(queryClient, input.id),
    onSuccess: restaurant => {
      toast.success(`${restaurant.name} was rejected`)
      return refresh()
    },
    onError: handleError
  })

  const suspend = useMutation({
    mutationFn: suspendRegistration,
    onMutate: input => removeOptimistically(queryClient, input.id),
    onSuccess: restaurant => {
      toast.success(`${restaurant.name} is suspended`)
      return refresh()
    },
    onError: handleError
  })

  const reactivate = useMutation({
    mutationFn: reactivateRegistration,
    onMutate: id => removeOptimistically(queryClient, id),
    onSuccess: restaurant => {
      toast.success(`${restaurant.name} is active again`)
      return refresh()
    },
    onError: handleError
  })

  return { approve, reject, suspend, reactivate }
}
