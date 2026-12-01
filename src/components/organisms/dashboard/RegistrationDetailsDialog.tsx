import type { RegistrationDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { DetailList, StatusBadge } from '@/components/molecules/dashboard'
import { PRODUCT_LABELS } from '@/lib/constants/restaurants'
import { formatDate } from '@/lib/utils/formatDate'

interface RegistrationDetailsDialogProps {
  registration: RegistrationDto
  onClose: () => void
}

export function RegistrationDetailsDialog({
  registration,
  onClose
}: RegistrationDetailsDialogProps) {
  const details = [
    { label: 'Owner', value: registration.ownerName },
    { label: 'Email', value: registration.ownerEmail },
    { label: 'Phone', value: registration.phone },
    { label: 'City', value: registration.city },
    { label: 'Cuisine', value: registration.cuisine },
    { label: 'Product', value: PRODUCT_LABELS[registration.product] }
  ]
  if (registration.statusReason) {
    details.push({ label: 'Reason', value: registration.statusReason })
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='rounded-3xl bg-card font-app'>
        <DialogTitle>{registration.name}</DialogTitle>
        <DialogDescription>Registered {formatDate(registration.createdAt)}</DialogDescription>
        <StatusBadge status={registration.status} />
        <DetailList items={details} />
      </DialogContent>
    </Dialog>
  )
}
