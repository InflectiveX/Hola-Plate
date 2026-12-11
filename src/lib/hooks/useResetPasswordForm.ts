import { useLocation } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { type ResetPasswordFormInput, resetPasswordFormSchema } from '@hola/shared'

import { useUpdatePassword } from '@/lib/auth/useAuthMutations'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const EMPTY_VALUES: ResetPasswordFormInput = { password: '', confirmPassword: '' }

export function useResetPasswordForm() {
  const { hash } = useLocation()
  // The emailed link carries the token after "#", so servers never log it.
  const token = new URLSearchParams(hash.slice(1)).get('token')
  const form = useForm<ResetPasswordFormInput>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: EMPTY_VALUES
  })
  const update = useUpdatePassword()
  const password = useWatch({ control: form.control, name: 'password' })

  const handleUpdate = form.handleSubmit(values => {
    if (token) update.mutate({ token, password: values.password })
  })

  return {
    hasToken: Boolean(token),
    register: form.register,
    errors: form.formState.errors,
    password,
    handleUpdate,
    isSubmitting: update.isPending,
    isUpdated: update.isSuccess,
    errorMessage: update.isError ? getErrorMessage(update.error) : undefined
  }
}
