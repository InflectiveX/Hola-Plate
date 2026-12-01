import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

import { TIMING } from '@/lib/constants/timing'

/** Auto-advancing slide index. Starts paused for people who prefer reduced motion. */
export function useSlideshow(slideCount: number) {
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(Boolean(shouldReduceMotion))

  useEffect(() => {
    if (isPaused || slideCount < 2) return undefined
    const timer = window.setTimeout(
      () => setActiveIndex(current => (current + 1) % slideCount),
      TIMING.SLIDE_DURATION_MS
    )
    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, slideCount])

  const togglePaused = () => setIsPaused(current => !current)

  return { activeIndex, isPaused, goTo: setActiveIndex, togglePaused }
}
