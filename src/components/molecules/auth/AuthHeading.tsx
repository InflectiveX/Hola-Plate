import { motion } from 'motion/react'

import { FADE_UP } from '@/lib/constants/motion'

interface AuthHeadingProps {
  eyebrow: string
  title: string
  subtitle: string
}

export function AuthHeading({ eyebrow, title, subtitle }: AuthHeadingProps) {
  return (
    <motion.header variants={FADE_UP} className='flex flex-col gap-2'>
      <p className='flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase'>
        <span aria-hidden='true' className='h-px w-6 bg-primary' />
        {eyebrow}
      </p>
      <h1 className='font-display text-4xl! leading-[1.05]! font-normal! tracking-wide uppercase sm:text-5xl!'>
        {title}
      </h1>
      <p className='text-muted-foreground'>{subtitle}</p>
    </motion.header>
  )
}
