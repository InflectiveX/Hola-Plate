import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { type ContactRequestInput, contactRequestSchema } from '@hola/shared'

import { createContactRequest } from '@/lib/http/client/contact'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const EMPTY_VALUES: ContactRequestInput = {
  name: '',
  email: '',
  restaurant: '',
  phone: '',
  message: ''
}

export function useContactForm() {
  const form = useForm<ContactRequestInput>({
    resolver: zodResolver(contactRequestSchema),
    defaultValues: EMPTY_VALUES
  })
  const send = useMutation({ mutationFn: createContactRequest })

  return {
    register: form.register,
    errors: form.formState.errors,
    handleSend: form.handleSubmit(values => send.mutate(values)),
    isSubmitting: send.isPending,
    isSent: send.isSuccess,
    errorMessage: send.isError ? getErrorMessage(send.error) : undefined
  }
}
