import { motion } from 'motion/react'

import { FIELD_LIMITS } from '@hola/shared'

import { ActionButton, TextLink } from '@/components/atoms'
import { FormAlert, FormField, PasswordField } from '@/components/molecules/auth'
import { SignedInPanel } from '@/components/organisms/auth/SignedInPanel'
import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/motion'
import { ROUTES } from '@/lib/constants/routes'
import { useSignInForm } from '@/lib/hooks/useSignInForm'
import type { PortalKey } from '@/types/auth'

interface SignInFormProps {
  portal: PortalKey
}

export function SignInForm({ portal }: SignInFormProps) {
  const { register, errors, handleSignIn, isSubmitting, errorMessage, user } = useSignInForm(portal)

  if (user) return <SignedInPanel user={user} />

  return (
    <motion.form
      noValidate
      onSubmit={handleSignIn}
      variants={STAGGER_CONTAINER}
      initial='hidden'
      animate='visible'
      className='flex flex-col gap-4'>
      <FormAlert message={errorMessage} />
      <FormField
        id={`${portal}-email`}
        label='Email'
        type='email'
        autoComplete='email'
        placeholder={portal === 'customer' ? 'you@example.com' : 'name@restaurant.com'}
        maxLength={FIELD_LIMITS.EMAIL}
        registration={register('email')}
        error={errors.email?.message}
      />
      <PasswordField
        id={`${portal}-password`}
        label='Password'
        autoComplete='current-password'
        registration={register('password')}
        error={errors.password?.message}
      />
      <motion.div variants={FADE_UP} className='flex justify-end text-sm'>
        <TextLink to={ROUTES.FORGOT_PASSWORD}>Forgot password?</TextLink>
      </motion.div>
      <motion.div variants={FADE_UP}>
        <ActionButton type='submit' isLoading={isSubmitting}>
          Sign in
        </ActionButton>
      </motion.div>
    </motion.form>
  )
}
