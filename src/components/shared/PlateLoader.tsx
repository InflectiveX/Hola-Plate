import { HoloPlateMark } from '@/app/components/landing/atoms/HoloPlateLogo'

interface PlateLoaderProps {
  label: string
  size?: number
}

/** The HoloPlate mark, hovering while something loads. */
export function PlateLoader({ label, size = 72 }: PlateLoaderProps) {
  return (
    <div role='status' className='flex flex-col items-center gap-3 p-4 font-app'>
      <span aria-hidden='true'>
        <HoloPlateMark size={size} animation='idle' />
      </span>
      <span className='animate-pulse text-sm font-semibold text-stone-600'>{label}</span>
    </div>
  )
}
