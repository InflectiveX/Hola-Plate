import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'

import { type CustomerSignUpInput, customerSignUpSchema } from '@hola/shared'

import { useCustomerSignUp } from '@/lib/auth/useAuthMutations'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const EMPTY_VALUES: CustomerSignUpInput = { name: '', email: '', password: '' }

export function useCustomerSignUpForm() {
  const form = useForm<CustomerSignUpInput>({
    resolver: zodResolver(customerSignUpSchema),
    defaultValues: EMPTY_VALUES
  })
  const signUp = useCustomerSignUp()
  const password = useWatch({ control: form.control, name: 'password' })

  const handleSignUp = form.handleSubmit(values => signUp.mutate(values))

  return {
    register: form.register,
    errors: form.formState.errors,
    password,
    handleSignUp,
    isSubmitting: signUp.isPending,
    errorMessage: signUp.isError ? getErrorMessage(signUp.error) : undefined,
    user: signUp.data?.user
  }
}
