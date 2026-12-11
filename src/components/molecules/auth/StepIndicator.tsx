import { cn } from '@/app/components/ui/utils'

interface StepIndicatorProps {
  titles: readonly string[]
  currentIndex: number
}

export function StepIndicator({ titles, currentIndex }: StepIndicatorProps) {
  return (
    <ol className='grid grid-cols-3 gap-2'>
      {titles.map((title, index) => (
        <li
          key={title}
          aria-current={index === currentIndex ? 'step' : undefined}
          className='flex flex-col gap-2'>
          <span aria-hidden='true' className='h-1.5 overflow-hidden rounded-full bg-muted'>
            <span
              className={cn(
                'block h-full origin-left rounded-full bg-linear-to-r from-primary to-accent transition-transform duration-500',
                index <= currentIndex ? 'scale-x-100' : 'scale-x-0'
              )}
            />
          </span>
          <span
            className={cn(
              'text-xs font-semibold',
              index === currentIndex ? 'text-foreground' : 'text-muted-foreground'
            )}>
            {index + 1}. {title}
          </span>
        </li>
      ))}
    </ol>
  )
}
