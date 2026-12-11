import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'

import { cn } from '@/app/components/ui/utils'
import { FADE_UP } from '@/lib/constants/motion'
import { useSpotlight } from '@/lib/hooks/useSpotlight'
import type { PortalContent } from '@/types/auth'

interface PortalCardProps {
  portal: PortalContent
  isActive: boolean
  onPreview: () => void
}

export function PortalCard({ portal, isActive, onPreview }: PortalCardProps) {
  const { path, label, action, summary, icon: Icon } = portal
  const { background, handlePointerMove } = useSpotlight()

  return (
    <motion.li variants={FADE_UP}>
      <Link
        to={path}
        onPointerEnter={onPreview}
        onPointerMove={handlePointerMove}
        onFocus={onPreview}
        className={cn(
          'group relative flex items-center gap-4 overflow-hidden rounded-2xl border bg-card p-4 shadow-xs transition duration-300 outline-none hover:-translate-y-1 hover:shadow-xl focus-visible:ring-4 focus-visible:ring-ring/40 active:scale-[0.98] motion-reduce:hover:translate-y-0',
          isActive ? 'border-primary/60 shadow-lg' : 'border-border'
        )}>
        <motion.span
          aria-hidden='true'
          style={{ background }}
          className='pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100'
        />
        <span
          className={cn(
            'relative flex size-12 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6',
            isActive ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
          )}>
          <Icon aria-hidden='true' className='size-5' />
        </span>
        <span className='relative flex min-w-0 flex-1 flex-col'>
          <span className='text-xs font-semibold tracking-wider text-muted-foreground uppercase'>
            {label}
          </span>
          <span className='font-semibold text-foreground'>{action}</span>
          <span className='text-sm text-muted-foreground'>{summary}</span>
        </span>
        <ArrowRight
          aria-hidden='true'
          className='relative size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1.5 group-hover:text-primary'
        />
      </Link>
    </motion.li>
  )
}
