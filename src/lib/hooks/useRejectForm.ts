import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type RejectRegistrationInput, rejectRegistrationSchema } from '@hola/shared'

const EMPTY_VALUES: RejectRegistrationInput = { reason: '' }

export function useRejectForm(onReject: (reason: string) => void) {
  const form = useForm<RejectRegistrationInput>({
    resolver: zodResolver(rejectRegistrationSchema),
    defaultValues: EMPTY_VALUES
  })

  const handleReject = form.handleSubmit(values => {
    onReject(values.reason)
    form.reset()
  })

  return { register: form.register, errors: form.formState.errors, handleReject }
}
