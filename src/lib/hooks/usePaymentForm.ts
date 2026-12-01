import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { type PaymentFormInput, paymentFormSchema } from '@hola/shared'

import { createPayment } from '@/lib/http/client/ordering'
import { useOrderingMutation } from '@/lib/ordering/orderingQueries'
import type { PaymentRequest } from '@/types/ordering'

export function usePaymentForm(tableId: string, onPaid: () => void) {
  const form = useForm<PaymentFormInput>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: { discount: '', discountReason: '' }
  })
  const pay = useOrderingMutation(createPayment, 'Payment recorded')

  const handlePay = (method: PaymentRequest['method']) =>
    void form.handleSubmit(values =>
      pay.mutate(
        {
          id: tableId,
          payment: {
            method,
            discountCents: Math.round(Number(values.discount || 0) * 100),
            discountReason: values.discountReason
          }
        },
        { onSuccess: onPaid }
      )
    )()

  return {
    register: form.register,
    errors: form.formState.errors,
    handlePay,
    isPaying: pay.isPending
  }
}
