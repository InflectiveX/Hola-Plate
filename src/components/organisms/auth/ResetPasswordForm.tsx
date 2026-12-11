import { ActionButton, TextLink } from '@/components/atoms'
import {
  FormAlert,
  PasswordField,
  PasswordStrengthMeter,
  StatusPanel
} from '@/components/molecules/auth'
import { ROUTES } from '@/lib/constants/routes'
import { useResetPasswordForm } from '@/lib/hooks/useResetPasswordForm'

export function ResetPasswordForm() {
  const {
    hasToken,
    register,
    errors,
    password,
    handleUpdate,
    isSubmitting,
    isUpdated,
    errorMessage
  } = useResetPasswordForm()

  if (!hasToken) {
    return (
      <div role='alert' className='flex flex-col gap-3'>
        <p>This reset link is not valid.</p>
        <TextLink to={ROUTES.FORGOT_PASSWORD}>Request a new link</TextLink>
      </div>
    )
  }
  if (isUpdated) {
    return (
      <StatusPanel title='Password changed' message='Sign in again with your new password.'>
        <TextLink to={ROUTES.PORTALS}>Choose your portal</TextLink>
      </StatusPanel>
    )
  }

  return (
    <form noValidate onSubmit={handleUpdate} className='flex flex-col gap-4'>
      <FormAlert message={errorMessage} />
      <PasswordField
        id='new-password'
        label='New password'
        autoComplete='new-password'
        registration={register('password')}
        error={errors.password?.message}
      />
      <PasswordStrengthMeter password={password} />
      <PasswordField
        id='new-password-confirm'
        label='Confirm new password'
        autoComplete='new-password'
        registration={register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />
      <ActionButton type='submit' isLoading={isSubmitting}>
        Change password
      </ActionButton>
    </form>
  )
}
