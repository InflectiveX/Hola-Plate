import { useState } from 'react'
import { Camera, X } from 'lucide-react'

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/app/components/ui/dialog'
import ModelViewer from '@/components/molecules/publicMenu/ModelViewer'
import { useCamera } from '@/lib/publicMenu/useCamera'
import { useTableAr } from '@/lib/publicMenu/useTableAr'

interface DishArViewerProps {
  url: string
  name: string
}

/** The dish in 3D, with a button that puts it in front of the camera. */
export default function DishArViewer({ url, name }: DishArViewerProps) {
  const { setElement, openAr, isCameraOpen, closeCamera } = useTableAr()
  const [video, setVideo] = useState<HTMLVideoElement | null>(null)
  const cameraError = useCamera(video)

  return (
    <div className='flex flex-col gap-2'>
      <ModelViewer url={url} name={name} variant='large' onElement={setElement} />
      <button
        type='button'
        onClick={openAr}
        className='flex cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-900 px-5 py-3.5 text-base font-bold text-white shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-stone-400 active:scale-[0.98]'>
        <Camera aria-hidden='true' className='size-5' />
        See it on your table
      </button>
      <p className='text-center text-xs text-stone-500'>Drag to spin, pinch to zoom.</p>
      {isCameraOpen && (
        <Dialog open onOpenChange={closeCamera}>
          <DialogContent className='block h-dvh max-w-full overflow-hidden rounded-none border-0 bg-stone-950 p-0 sm:max-w-full [&>button:last-child]:hidden'>
            <DialogTitle className='sr-only'>{name} in your room</DialogTitle>
            <DialogDescription className='sr-only'>
              The camera view with the dish on top.
            </DialogDescription>
            <video
              ref={setVideo}
              muted
              playsInline
              className='absolute inset-0 size-full object-cover'
            />
            <ModelViewer url={url} name={name} variant='camera' />
            <p
              role='status'
              className='absolute inset-x-4 top-4 mx-auto w-fit rounded-full bg-black/70 px-4 py-2 text-center text-sm text-white'>
              {cameraError || 'Point at your table. Drag to turn, pinch to resize.'}
            </p>
            <button
              type='button'
              onClick={closeCamera}
              className='absolute bottom-6 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 font-bold whitespace-nowrap text-stone-900 shadow-xl outline-none focus-visible:ring-4 focus-visible:ring-white/60'>
              <X aria-hidden='true' className='size-5' />
              Close camera
            </button>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
