import { cn } from '@/app/components/ui/utils'

interface PlateAvatarProps {
  initials: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES = {
  sm: 'size-9 p-[3px] text-xs',
  md: 'size-11 p-1 text-sm',
  lg: 'size-16 p-1.5 text-lg'
} as const

/** Initials served on a plate: rim, well and food colour. */
export function PlateAvatar({ initials, size = 'md', className }: PlateAvatarProps) {
  return (
    <span
      aria-hidden='true'
      className={cn(
        'flex shrink-0 rounded-full bg-card shadow-[0_3px_10px_rgb(20_17_16/0.18)] ring-1 ring-border',
        SIZE_CLASSES[size],
        className
      )}>
      <span className='flex size-full items-center justify-center rounded-full bg-linear-to-br from-paprika-hot to-paprika-deep font-bold tracking-wide text-primary-foreground ring-1 ring-accent/60 ring-inset'>
        {initials}
      </span>
    </span>
  )
}
