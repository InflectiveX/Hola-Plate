import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { ActionButton } from '@/components/atoms'
import { QrImage } from '@/components/molecules/publicMenu'
import { downloadQr } from '@/lib/publicMenu/qr'

interface QrDialogProps {
  name: string
  slug: string
  url: string
  onClose: () => void
}

export function QrDialog({ name, slug, url, onClose }: QrDialogProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='justify-items-center rounded-3xl bg-card font-app sm:max-w-sm'>
        <DialogTitle>{name}</DialogTitle>
        <DialogDescription className='break-all'>{url}</DialogDescription>
        <QrImage url={url} label={`QR code for ${name}`} className='w-56' />
        <div className='flex w-full gap-3'>
          <ActionButton onClick={() => void downloadQr(url, slug, 'png')}>
            Download PNG
          </ActionButton>
          <ActionButton variant='outline' onClick={() => void downloadQr(url, slug, 'svg')}>
            Download SVG
          </ActionButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}
