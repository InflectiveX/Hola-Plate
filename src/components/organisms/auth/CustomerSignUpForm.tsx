import { motion } from 'motion/react'

import { FIELD_LIMITS } from '@hola/shared'

import { ActionButton } from '@/components/atoms'
import {
  FormAlert,
  FormField,
  PasswordField,
  PasswordStrengthMeter
} from '@/components/molecules/auth'
import { SignedInPanel } from '@/components/organisms/auth/SignedInPanel'
import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/motion'
import { useCustomerSignUpForm } from '@/lib/hooks/useCustomerSignUpForm'

export function CustomerSignUpForm() {
  const { register, errors, password, handleSignUp, isSubmitting, errorMessage, user } =
    useCustomerSignUpForm()

  if (user) return <SignedInPanel user={user} />

  return (
    <motion.form
      noValidate
      onSubmit={handleSignUp}
      variants={STAGGER_CONTAINER}
      initial='hidden'
      animate='visible'
      className='flex flex-col gap-4'>
      <FormAlert message={errorMessage} />
      <FormField
        id='sign-up-name'
        label='Name'
        autoComplete='name'
        maxLength={FIELD_LIMITS.NAME}
        registration={register('name')}
        error={errors.name?.message}
      />
      <FormField
        id='sign-up-email'
        label='Email'
        type='email'
        autoComplete='email'
        placeholder='you@example.com'
        maxLength={FIELD_LIMITS.EMAIL}
        registration={register('email')}
        error={errors.email?.message}
      />
      <PasswordField
        id='sign-up-password'
        label='Password'
        autoComplete='new-password'
        registration={register('password')}
        error={errors.password?.message}
      />
      <PasswordStrengthMeter password={password} />
      <motion.div variants={FADE_UP}>
        <ActionButton type='submit' isLoading={isSubmitting}>
          Create account
        </ActionButton>
      </motion.div>
    </motion.form>
  )
}
