import { PlateLoader } from '@/components/shared/PlateLoader'

export function PageSkeleton() {
  return (
    <div className='flex min-h-dvh items-center justify-center'>
      <PlateLoader label='Loading HoloPlate…' size={96} />
    </div>
  )
}
