import type { FieldErrors, UseFormRegister } from 'react-hook-form'

import type { RegisterRestaurantFormInput } from '@hola/shared'
import { FIELD_LIMITS } from '@hola/shared'

import {
  FormField,
  PasswordField,
  PasswordStrengthMeter,
  ProductChoice
} from '@/components/molecules/auth'
import { PRODUCT_OPTIONS } from '@/lib/constants/registration'

interface RegistrationStepsProps {
  stepIndex: number
  password: string
  register: UseFormRegister<RegisterRestaurantFormInput>
  errors: FieldErrors<RegisterRestaurantFormInput>
}

export function RegistrationSteps({
  stepIndex,
  password,
  register,
  errors
}: RegistrationStepsProps) {
  switch (stepIndex) {
    case 0:
      return (
        <div className='flex flex-col gap-4'>
          <FormField
            id='owner-name'
            label='Your full name'
            autoComplete='name'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('ownerName')}
            error={errors.ownerName?.message}
          />
          <FormField
            id='owner-email'
            label='Work email'
            type='email'
            autoComplete='email'
            maxLength={FIELD_LIMITS.EMAIL}
            registration={register('email')}
            error={errors.email?.message}
          />
          <PasswordField
            id='owner-password'
            label='Password'
            autoComplete='new-password'
            registration={register('password')}
            error={errors.password?.message}
          />
          <PasswordStrengthMeter password={password} />
          <PasswordField
            id='owner-confirm-password'
            label='Confirm password'
            autoComplete='new-password'
            registration={register('confirmPassword')}
            error={errors.confirmPassword?.message}
          />
        </div>
      )
    case 1:
      return (
        <div className='flex flex-col gap-4'>
          <FormField
            id='restaurant-name'
            label='Restaurant name'
            autoComplete='organization'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('restaurantName')}
            error={errors.restaurantName?.message}
          />
          <FormField
            id='restaurant-cuisine'
            label='Cuisine'
            placeholder='Sri Lankan, Italian, seafood'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('cuisine')}
            error={errors.cuisine?.message}
          />
          <FormField
            id='restaurant-city'
            label='City'
            autoComplete='address-level2'
            maxLength={FIELD_LIMITS.NAME}
            registration={register('city')}
            error={errors.city?.message}
          />
          <FormField
            id='restaurant-phone'
            label='Phone'
            type='tel'
            autoComplete='tel'
            maxLength={FIELD_LIMITS.PHONE_MAX}
            registration={register('phone')}
            error={errors.phone?.message}
          />
        </div>
      )
    default:
      return (
        <fieldset className='flex flex-col gap-3'>
          <legend className='mb-3 text-sm font-semibold'>Which product do you want?</legend>
          {PRODUCT_OPTIONS.map(option => (
            <ProductChoice
              key={option.value}
              value={option.value}
              title={option.title}
              description={option.description}
              registration={register('product')}
            />
          ))}
          {errors.product && (
            <p role='alert' className='text-sm text-destructive'>
              {errors.product.message}
            </p>
          )}
        </fieldset>
      )
  }
}
