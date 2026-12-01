import { motion } from 'motion/react'

import { STAGGER_CONTAINER, WORD_RISE } from '@/lib/constants/motion'

interface KineticHeadlineProps {
  text: string
}

/** Headline whose words rise into place one after another. Words must be unique. */
export function KineticHeadline({ text }: KineticHeadlineProps) {
  return (
    <motion.p
      aria-label={text}
      variants={STAGGER_CONTAINER}
      initial='hidden'
      animate='visible'
      className='flex max-w-lg flex-wrap gap-x-[0.25em] font-display text-4xl leading-[1.08] tracking-wide uppercase lg:text-6xl xl:text-7xl'>
      {text.split(' ').map(word => (
        <span key={word} aria-hidden='true' className='overflow-hidden pb-[0.04em]'>
          <motion.span variants={WORD_RISE} className='inline-block'>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  )
}
