import { useNavigate } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import type { AuthSessionDto, SignInInput } from '@hola/shared'

import { ROLE_INFO } from '@/lib/auth/roleRoutes'
import {
  createCustomerAccount,
  createPasswordReset,
  createPortalSession,
  createRestaurantRegistration,
  deleteSession,
  updatePassword
} from '@/lib/http/client/auth'
import { authKeys } from '@/lib/http/queryKeys'
import { tokenStore } from '@/lib/http/tokenStore'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { PortalKey } from '@/types/auth'

const showError = (error: unknown) => {
  toast.error(getErrorMessage(error))
}

/** Stores the new session and opens the start screen for the user's role. */
function useStartSession() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return async (session: AuthSessionDto) => {
    tokenStore.set(session.accessToken)
    // Nothing cached for a previous user may carry over.
    queryClient.removeQueries()
    queryClient.setQueryData(authKeys.session(), session.user)
    await queryClient.invalidateQueries({ queryKey: authKeys.session(), refetchType: 'none' })
    await navigate(ROLE_INFO[session.user.role].home, { replace: true })
  }
}

export function useSignIn(portal: PortalKey) {
  const startSession = useStartSession()

  return useMutation({
    mutationFn: (input: SignInInput) => createPortalSession(portal, input),
    onSuccess: startSession,
    onError: showError
  })
}

export function useCustomerSignUp() {
  const startSession = useStartSession()

  return useMutation({
    mutationFn: createCustomerAccount,
    onSuccess: startSession,
    onError: showError
  })
}

export function useSignOut() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteSession,
    // The route guard sees the empty session and returns to the sign-in page.
    onSuccess: () => {
      tokenStore.set(null)
      queryClient.setQueryData(authKeys.session(), null)
      queryClient.removeQueries({ predicate: query => query.queryKey[0] !== authKeys.all[0] })
    },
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

export function useUpdatePassword() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updatePassword,
    // Changing the password ends every session on the server.
    onSuccess: () => {
      tokenStore.set(null)
      queryClient.setQueryData(authKeys.session(), null)
    },
    onError: showError
  })
}
