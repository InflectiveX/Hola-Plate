import { heroBurger } from '@/app/components/landing/data'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import DishArViewer from '@/components/organisms/publicMenu/DishArViewer'
import { PlateLoader } from '@/components/shared'
import { useDemoBurger } from '@/lib/publicMenu/useDemoBurger'

interface BurgerDemoDialogProps {
  onClose: () => void
}

/** The landing page's AR demo: the hero burger, shown the way a diner sees a dish. */
export default function BurgerDemoDialog({ onClose }: BurgerDemoDialogProps) {
  const { data: url, isError } = useDemoBurger()

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='h-dvh max-w-full content-start overflow-y-auto rounded-none bg-white font-app sm:h-auto sm:max-h-[92dvh] sm:max-w-3xl sm:rounded-3xl'>
        <DialogTitle className='text-2xl'>
          {heroBurger.name} · {heroBurger.price}
        </DialogTitle>
        <DialogDescription>A demo of what your diners see when they open a dish.</DialogDescription>
        {url && <DishArViewer url={url} name={heroBurger.name} />}
        {!url && !isError && <PlateLoader label='Plating your burger…' />}
        {isError && (
          <p role='alert' className='rounded-2xl bg-stone-100 p-6 text-center text-sm'>
            The demo could not be loaded. Close it and try again.
          </p>
        )}
      </DialogContent>
    </Dialog>
  )
}
