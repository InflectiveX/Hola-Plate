import { useQuery } from '@tanstack/react-query'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'
import { FormField } from '@/components/molecules/auth'
import { StatusPill } from '@/components/molecules/dashboard'
import { OrderLines } from '@/components/molecules/service'
import { ORDER_STATUS_INFO_KEYS, PAYMENT_METHODS } from '@/lib/constants/payment'
import { usePaymentForm } from '@/lib/hooks/usePaymentForm'
import { billQuery } from '@/lib/ordering/orderingQueries'
import { formatPrice } from '@/lib/utils/formatPrice'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

interface BillDialogProps {
  tableId: string
  canPay: boolean
  canDiscount: boolean
  onClose: () => void
}

export function BillDialog({ tableId, canPay, canDiscount, onClose }: BillDialogProps) {
  const { data: bill, error } = useQuery(billQuery(tableId))
  const { register, errors, handlePay, isPaying } = usePaymentForm(tableId, onClose)

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='max-h-[90dvh] overflow-y-auto rounded-3xl bg-card font-app'>
        <DialogTitle>{bill ? `Bill for table ${bill.tableNumber}` : 'Bill'}</DialogTitle>
        <DialogDescription>
          Every order must be served or cancelled before payment.
        </DialogDescription>
        {error && <p role='alert'>{getErrorMessage(error)}</p>}
        {bill?.orders.map(order => (
          <section
            key={order.id}
            className='flex flex-col gap-2 border-t border-dashed border-border pt-3 text-sm'>
            <StatusPill {...ORDER_STATUS_INFO_KEYS[order.status]} />
            <OrderLines order={order} />
          </section>
        ))}
        {bill && (
          <p className='flex justify-between border-t-2 border-border pt-3 text-lg font-extrabold'>
            <span>Total</span>
            <span className='font-ticket'>{formatPrice(bill.totalCents)}</span>
          </p>
        )}
        {bill && canPay && (
          <form
            noValidate
            // Pressing Enter must not choose a payment method by accident.
            onSubmit={event => event.preventDefault()}
            className='flex flex-col gap-3'>
            {canDiscount && (
              <div className='grid gap-3 sm:grid-cols-2'>
                <FormField
                  id='pay-discount'
                  label='Discount'
                  placeholder='0.00'
                  registration={register('discount')}
                  error={errors.discount?.message}
                />
                <FormField
                  id='pay-reason'
                  label='Reason for discount'
                  registration={register('discountReason')}
                  error={errors.discountReason?.message}
                />
              </div>
            )}
            <div className='flex gap-3'>
              {PAYMENT_METHODS.map(method => (
                <ActionButton
                  key={method.value}
                  isLoading={isPaying}
                  onClick={() => handlePay(method.value)}>
                  {method.label}
                </ActionButton>
              ))}
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
