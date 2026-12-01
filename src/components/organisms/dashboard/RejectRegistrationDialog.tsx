import { FIELD_LIMITS, type RegistrationDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton, TextArea } from '@/components/atoms'
import { useRejectForm } from '@/lib/hooks/useRejectForm'

interface RejectRegistrationDialogProps {
  registration: RegistrationDto
  /** The action word, such as "Reject" or "Suspend". */
  verb: string
  onSubmit: (reason: string) => void
  onClose: () => void
}

export function RejectRegistrationDialog({
  registration,
  verb,
  onSubmit,
  onClose
}: RejectRegistrationDialogProps) {
  const { register, errors, handleReject } = useRejectForm(reason => {
    onSubmit(reason)
    onClose()
  })
  const error = errors.reason?.message
  const reason = register('reason')

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='rounded-3xl bg-card font-app'>
        <DialogTitle>
          {verb} {registration.name}
        </DialogTitle>
        <DialogDescription>The owner receives this reason.</DialogDescription>
        <form noValidate onSubmit={handleReject} className='flex flex-col gap-3'>
          <label htmlFor='reject-reason' className='text-sm font-semibold'>
            Reason
          </label>
          <TextArea
            id='reject-reason'
            ref={reason.ref}
            name={reason.name}
            onChange={reason.onChange}
            onBlur={reason.onBlur}
            maxLength={FIELD_LIMITS.DESCRIPTION}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'reject-reason-error' : undefined}
          />
          {error && (
            <p id='reject-reason-error' role='alert' className='text-sm text-destructive'>
              {error}
            </p>
          )}
          <ActionButton type='submit'>{verb} restaurant</ActionButton>
        </form>
      </DialogContent>
    </Dialog>
  )
}
