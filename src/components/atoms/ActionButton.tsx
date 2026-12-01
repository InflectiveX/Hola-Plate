import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '@/app/components/ui/utils'

interface ActionButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  variant?: 'primary' | 'outline'
  isLoading?: boolean
  onClick?: () => void
  className?: string
}

const VARIANT_CLASSES = {
  primary:
    'bg-linear-to-b from-paprika-hot to-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40',
  outline: 'border border-border bg-card text-foreground hover:border-foreground/30'
} as const

export function ActionButton({
  children,
  type = 'button',
  variant = 'primary',
  isLoading = false,
  onClick,
  className
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isLoading}
      aria-busy={isLoading}
      className={cn(
        'group relative inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl px-5 text-sm font-semibold transition outline-none hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-ring/40 active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 motion-reduce:hover:translate-y-0',
        VARIANT_CLASSES[variant],
        className
      )}>
      <span
        aria-hidden='true'
        className='absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-white/25 blur-sm transition-transform duration-700 group-hover:translate-x-[640%] motion-reduce:hidden'
      />
      {isLoading && <LoaderCircle aria-hidden='true' className='size-4 animate-spin' />}
      <span className='relative'>{children}</span>
      {variant === 'primary' && !isLoading && (
        <ArrowRight
          aria-hidden='true'
          className='absolute right-5 size-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100'
        />
      )}
    </button>
  )
}
