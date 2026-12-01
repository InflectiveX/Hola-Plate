import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'

interface ConfirmDialogProps {
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onConfirm,
  onClose
}: ConfirmDialogProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='rounded-3xl bg-card font-app'>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        <div className='flex gap-3'>
          <ActionButton variant='outline' onClick={onClose}>
            Keep it
          </ActionButton>
          <ActionButton
            onClick={() => {
              onConfirm()
              onClose()
            }}>
            {confirmLabel}
          </ActionButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
