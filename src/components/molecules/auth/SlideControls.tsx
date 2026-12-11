import { Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'

import { cn } from '@/app/components/ui/utils'
import { TIMING } from '@/lib/constants/timing'
import type { ShowcaseSlide } from '@/types/auth'

interface SlideControlsProps {
  slides: readonly ShowcaseSlide[]
  activeIndex: number
  isPaused: boolean
  onSelect: (index: number) => void
  onTogglePaused: () => void
}

const FILL_START = { scaleX: 0 }
const FILL_END = { scaleX: 1 }
const FILL_TIMING = { duration: TIMING.SLIDE_DURATION_MS / 1000, ease: 'linear' as const }
const NO_TIMING = { duration: 0 }

export function SlideControls({
  slides,
  activeIndex,
  isPaused,
  onSelect,
  onTogglePaused
}: SlideControlsProps) {
  const Icon = isPaused ? Play : Pause

  return (
    <div className='flex items-center gap-3'>
      <div className='flex gap-2'>
        {slides.map((slide, index) => (
          <button
            key={slide.headline}
            type='button'
            onClick={() => onSelect(index)}
            aria-label={`Show slide: ${slide.headline}`}
            aria-current={index === activeIndex}
            className={cn(
              'group flex h-6 cursor-pointer items-center rounded-sm outline-none transition-[width] duration-500 focus-visible:ring-2 focus-visible:ring-accent',
              index === activeIndex ? 'w-14' : 'w-7'
            )}>
            <span className='block h-1 w-full overflow-hidden rounded-full bg-white/30 group-hover:bg-white/50'>
              {index === activeIndex && (
                <motion.span
                  key={`${activeIndex}-${isPaused}`}
                  initial={isPaused ? FILL_END : FILL_START}
                  animate={FILL_END}
                  transition={isPaused ? NO_TIMING : FILL_TIMING}
                  className='block h-full origin-left bg-accent'
                />
              )}
            </span>
          </button>
        ))}
      </div>
      <button
        type='button'
        onClick={onTogglePaused}
        aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
        className='flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/25 outline-none transition hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-accent'>
        <Icon aria-hidden='true' className='size-3.5' />
      </button>
    </div>
  )
}
