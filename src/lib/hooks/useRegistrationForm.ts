import { type FormEvent, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { type RegisterRestaurantFormInput, registerRestaurantFormSchema } from '@hola/shared'

import { useRestaurantRegistration } from '@/lib/auth/useAuthMutations'
import { REGISTRATION_STEPS } from '@/lib/constants/registration'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const EMPTY_VALUES: Partial<RegisterRestaurantFormInput> = {
  ownerName: '',
  email: '',
  password: '',
  confirmPassword: '',
  restaurantName: '',
  cuisine: '',
  city: '',
  phone: ''
}

export function useRegistrationForm() {
  const form = useForm<RegisterRestaurantFormInput>({
    resolver: zodResolver(registerRestaurantFormSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onTouched'
  })
  const [stepIndex, setStepIndex] = useState(0)
  const registration = useRestaurantRegistration()
  const password = useWatch({ control: form.control, name: 'password' })
  const isLastStep = stepIndex === REGISTRATION_STEPS.length - 1

  const submitAll = form.handleSubmit(({ confirmPassword: _confirm, ...request }) =>
    registration.mutate(request)
  )

  const goForward = async () => {
    const isValid = await form.trigger([...REGISTRATION_STEPS[stepIndex].fields], {
      shouldFocus: true
    })
    if (isValid) setStepIndex(current => current + 1)
  }

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void (isLastStep ? submitAll() : goForward())
  }

  const handleBack = () => setStepIndex(current => Math.max(current - 1, 0))

  return {
    register: form.register,
    errors: form.formState.errors,
    password,
    stepIndex,
    isLastStep,
    handleContinue,
    handleBack,
    isSubmitting: registration.isPending,
    isRegistered: registration.isSuccess,
    errorMessage: registration.isError ? getErrorMessage(registration.error) : undefined
  }
}
