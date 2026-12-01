import { Link } from 'react-router'
import type { ReactNode } from 'react'

import { cn } from '@/app/components/ui/utils'

interface TextLinkProps {
  to: string
  children: ReactNode
  className?: string
}

export function TextLink({ to, children, className }: TextLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        'rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}>
      {children}
    </Link>
  )
}
