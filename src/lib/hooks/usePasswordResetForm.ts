import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type PasswordResetRequestInput, passwordResetRequestSchema } from '@hola/shared'

import { usePasswordReset } from '@/lib/auth/useAuthMutations'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const EMPTY_VALUES: PasswordResetRequestInput = { email: '' }

export function usePasswordResetForm() {
  const form = useForm<PasswordResetRequestInput>({
    resolver: zodResolver(passwordResetRequestSchema),
    defaultValues: EMPTY_VALUES
  })
  const reset = usePasswordReset()

  const handleReset = form.handleSubmit(values => reset.mutate(values))

  return {
    register: form.register,
    errors: form.formState.errors,
    handleReset,
    isSubmitting: reset.isPending,
    isSent: reset.isSuccess,
    errorMessage: reset.isError ? getErrorMessage(reset.error) : undefined
  }
}
