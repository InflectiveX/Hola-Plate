import { Check } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/motion'

interface StatusPanelProps {
  title: string
  message: string
  children?: ReactNode
}

export function StatusPanel({ title, message, children }: StatusPanelProps) {
  return (
    <motion.div
      role='status'
      variants={STAGGER_CONTAINER}
      initial='hidden'
      animate='visible'
      className='flex flex-col gap-5'>
      <motion.span
        variants={FADE_UP}
        className='flex size-14 items-center justify-center rounded-2xl bg-success text-success-foreground shadow-lg shadow-success/25'>
        <Check aria-hidden='true' className='size-7' />
      </motion.span>
      <motion.h2
        variants={FADE_UP}
        className='font-display text-4xl! leading-tight! font-normal! tracking-wide uppercase'>
        {title}
      </motion.h2>
      <motion.p variants={FADE_UP} className='text-muted-foreground'>
        {message}
      </motion.p>
      {children && <motion.div variants={FADE_UP}>{children}</motion.div>}
    </motion.div>
  )
}
