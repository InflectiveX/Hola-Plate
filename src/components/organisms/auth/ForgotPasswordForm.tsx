import { FIELD_LIMITS } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import { FormAlert, FormField, StatusPanel } from '@/components/molecules/auth'
import { usePasswordResetForm } from '@/lib/hooks/usePasswordResetForm'

export function ForgotPasswordForm() {
  const { register, errors, handleReset, isSubmitting, isSent, errorMessage } =
    usePasswordResetForm()

  if (isSent) {
    return (
      <StatusPanel
        title='Check your email'
        message='If an account exists for that address, a reset link is on its way.'
      />
    )
  }

  return (
    <form noValidate onSubmit={handleReset} className='flex flex-col gap-4'>
      <FormAlert message={errorMessage} />
      <FormField
        id='reset-email'
        label='Email'
        type='email'
        autoComplete='email'
        maxLength={FIELD_LIMITS.EMAIL}
        registration={register('email')}
        error={errors.email?.message}
      />
      <ActionButton type='submit' isLoading={isSubmitting}>
        Send reset link
      </ActionButton>
    </form>
  )
}
