import type { LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { CARD_SWAP, FLOATING_CARD } from '@/lib/constants/motion'

interface LiveCardProps {
  icon: LucideIcon
  title: string
  text: string
}

/** Floating notification that swaps when its title changes. */
export function LiveCard({ icon: Icon, title, text }: LiveCardProps) {
  return (
    <motion.div
      animate={FLOATING_CARD.animate}
      transition={FLOATING_CARD.transition}
      className='h-18 w-fit'>
      <AnimatePresence mode='wait'>
        <motion.div
          key={title}
          initial={CARD_SWAP.initial}
          animate={CARD_SWAP.animate}
          exit={CARD_SWAP.exit}
          transition={CARD_SWAP.transition}
          className='flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 py-3 pr-6 pl-3 shadow-2xl backdrop-blur-md'>
          <span className='relative flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground'>
            <Icon aria-hidden='true' className='size-5' />
            <span aria-hidden='true' className='absolute -top-1 -right-1 flex size-3'>
              <span className='absolute size-full animate-ping rounded-full bg-paprika-hot motion-reduce:animate-none' />
              <span className='size-3 rounded-full border-2 border-ink bg-paprika-hot' />
            </span>
          </span>
          <span className='flex flex-col'>
            <span className='text-sm font-semibold'>{title}</span>
            <span className='text-sm text-ink-foreground/75'>{text}</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
