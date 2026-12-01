import { cn } from '@/app/components/ui/utils'

interface StatusPillProps {
  label: string
  className: string
}

export function StatusPill({ label, className }: StatusPillProps) {
  return (
    <span
      className={cn(
        'w-fit rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap',
        className
      )}>
      {label}
    </span>
  )
}
