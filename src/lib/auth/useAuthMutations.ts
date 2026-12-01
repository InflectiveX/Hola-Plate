import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import type { AuthSessionDto, SignInInput } from '@hola/shared'

import {
  createCustomerAccount,
  createPasswordReset,
  createPortalSession,
  createRestaurantRegistration
} from '@/lib/http/client/auth'
import { authKeys } from '@/lib/http/queryKeys'
import { tokenStore } from '@/lib/http/tokenStore'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { PortalKey } from '@/types/auth'

const showError = (error: unknown) => {
  toast.error(getErrorMessage(error))
}

function useStoreSession() {
  const queryClient = useQueryClient()

  return (session: AuthSessionDto) => {
    tokenStore.set(session.accessToken)
    queryClient.setQueryData(authKeys.session(), session.user)
    return queryClient.invalidateQueries({ queryKey: authKeys.session(), refetchType: 'none' })
  }
}

export function useSignIn(portal: PortalKey) {
  const storeSession = useStoreSession()

  return useMutation({
    mutationFn: (input: SignInInput) => createPortalSession(portal, input),
    onSuccess: storeSession,
    onError: showError
  })
}

export function useCustomerSignUp() {
  const storeSession = useStoreSession()

  return useMutation({
    mutationFn: createCustomerAccount,
    onSuccess: storeSession,
    onError: showError
  })
}

export function useRestaurantRegistration() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRestaurantRegistration,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.registration() }),
    onError: showError
  })
}

export function usePasswordReset() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPasswordReset,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.all }),
    onError: showError
  })
}
