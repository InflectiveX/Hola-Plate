import { FIELD_LIMITS } from '@hola/shared'

import { ActionButton, TextArea } from '@/components/atoms'
import { FormAlert, FormField, StatusPanel } from '@/components/molecules/auth'
import { useContactForm } from '@/lib/hooks/useContactForm'

export function ContactForm() {
  const { register, errors, handleSend, isSubmitting, isSent, errorMessage } = useContactForm()

  if (isSent) {
    return <StatusPanel title='Message sent' message='Thank you. We will reply by email.' />
  }

  return (
    <form noValidate onSubmit={handleSend} className='flex flex-col gap-4'>
      <FormAlert message={errorMessage} />
      <FormField
        id='contact-name'
        label='Your name'
        autoComplete='name'
        maxLength={FIELD_LIMITS.NAME}
        registration={register('name')}
        error={errors.name?.message}
      />
      <FormField
        id='contact-email'
        label='Email'
        type='email'
        autoComplete='email'
        maxLength={FIELD_LIMITS.EMAIL}
        registration={register('email')}
        error={errors.email?.message}
      />
      <FormField
        id='contact-restaurant'
        label='Restaurant name'
        autoComplete='organization'
        maxLength={FIELD_LIMITS.NAME}
        registration={register('restaurant')}
        error={errors.restaurant?.message}
      />
      <FormField
        id='contact-phone'
        label='Phone (optional)'
        type='tel'
        autoComplete='tel'
        maxLength={FIELD_LIMITS.PHONE_MAX}
        registration={register('phone')}
        error={errors.phone?.message}
      />
      <div className='flex flex-col gap-1.5'>
        <label htmlFor='contact-message' className='text-sm font-semibold text-foreground'>
          Dishes you want in 3D
        </label>
        <TextArea
          id='contact-message'
          maxLength={FIELD_LIMITS.DESCRIPTION}
          aria-invalid={Boolean(errors.message)}
          {...register('message')}
        />
        {errors.message && (
          <p role='alert' className='text-sm text-destructive'>
            {errors.message.message}
          </p>
        )}
      </div>
      <ActionButton type='submit' isLoading={isSubmitting}>
        Send message
      </ActionButton>
    </form>
  )
}
