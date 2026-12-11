import { lazy, Suspense } from 'react'

import type { MenuItemDto } from '@hola/shared'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import { PlateLoader } from '@/components/shared'
import { useDishModel } from '@/lib/menu/useDishModel'
import { getErrorMessage } from '@/lib/utils/getErrorMessage'

const ModelViewer = lazy(() => import('@/components/molecules/publicMenu/ModelViewer'))

interface DishModelDialogProps {
  item: MenuItemDto
  onClose: () => void
}

export function DishModelDialog({ item, onClose }: DishModelDialogProps) {
  const { query, create } = useDishModel(item.id)
  const model = query.data
  const isBusy = create.isPending || model?.status === 'PROCESSING'

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className='max-h-[90dvh] overflow-y-auto rounded-3xl bg-white font-app'>
        <DialogTitle>3D model of {item.name}</DialogTitle>
        <DialogDescription>
          Upload one clear photo of the whole dish, taken from slightly above on a plain background.
          It takes a minute or two.
        </DialogDescription>
        {query.error && (
          <p role='alert' className='text-sm text-destructive'>
            {getErrorMessage(query.error)}
          </p>
        )}
        {model?.modelUrl && (
          <Suspense fallback={<PlateLoader label='Opening the 3D view…' />}>
            <ModelViewer url={model.modelUrl} name={item.name} />
          </Suspense>
        )}
        {isBusy && (
          <div className='flex flex-col gap-2'>
            <PlateLoader
              label={
                create.isPending ? 'Sending your photo…' : `Building the model… ${model?.progress}%`
              }
            />
            <progress
              aria-label='Model progress'
              className='h-2 w-full accent-primary'
              max={100}
              value={model?.progress ?? 0}
            />
          </div>
        )}
        {model?.status === 'FAILED' && !isBusy && (
          <p role='alert' className='text-sm text-destructive'>
            The model could not be built. Try a clearer photo.
          </p>
        )}
        <label className='flex flex-col gap-2 text-sm font-semibold'>
          {model?.modelUrl ? 'Replace with a new photo' : 'Dish photo'}
          <input
            type='file'
            accept='image/*'
            disabled={isBusy}
            className='w-full text-sm font-normal file:mr-3 file:cursor-pointer file:rounded-xl file:border-0 file:bg-primary file:px-4 file:py-3 file:font-semibold file:text-primary-foreground disabled:opacity-50'
            onChange={event => {
              const file = event.target.files?.[0]
              if (file) create.mutate(file)
              event.target.value = ''
            }}
          />
        </label>
      </DialogContent>
    </Dialog>
  )
}
