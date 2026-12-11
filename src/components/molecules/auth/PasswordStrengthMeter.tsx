import { cn } from '@/app/components/ui/utils'
import { getPasswordStrength } from '@/lib/utils/getPasswordStrength'

interface PasswordStrengthMeterProps {
  password: string
}

const BARS = [1, 2, 3, 4] as const

const LEVELS = [
  { label: 'Too short', bar: 'bg-destructive' },
  { label: 'Weak', bar: 'bg-destructive' },
  { label: 'Fair', bar: 'bg-accent' },
  { label: 'Good', bar: 'bg-success' },
  { label: 'Strong', bar: 'bg-success' }
] as const

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  if (!password) return null

  const score = getPasswordStrength(password)
  const { label, bar } = LEVELS[score]

  return (
    <div className='flex items-center gap-3'>
      <div aria-hidden='true' className='grid flex-1 grid-cols-4 gap-1.5'>
        {BARS.map(level => (
          <span key={level} className='h-1.5 overflow-hidden rounded-full bg-muted'>
            <span
              className={cn(
                'block h-full origin-left rounded-full transition-transform duration-500',
                bar,
                level <= score ? 'scale-x-100' : 'scale-x-0'
              )}
            />
          </span>
        ))}
      </div>
      <p aria-live='polite' className='w-20 text-right text-xs font-semibold text-muted-foreground'>
        {label}
      </p>
    </div>
  )
}
