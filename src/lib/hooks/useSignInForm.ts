import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type SignInInput, signInSchema } from '@hola/shared'

import { useSignIn } from '@/lib/auth/useAuthMutations'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'
import type { PortalKey } from '@/types/auth'

const EMPTY_VALUES: SignInInput = { email: '', password: '' }

export function useSignInForm(portal: PortalKey) {
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: EMPTY_VALUES
  })
  const signIn = useSignIn(portal)

  const handleSignIn = form.handleSubmit(values => signIn.mutate(values))

  return {
    register: form.register,
    errors: form.formState.errors,
    handleSignIn,
    isSubmitting: signIn.isPending,
    errorMessage: signIn.isError ? getErrorMessage(signIn.error) : undefined,
    user: signIn.data?.user
  }
}
