import { useMotionTemplate, useMotionValue } from 'motion/react'
import type { PointerEvent } from 'react'

const OFF_CARD = -300

/** A soft saffron glow that follows the pointer across a card. */
export function useSpotlight() {
  const x = useMotionValue(OFF_CARD)
  const y = useMotionValue(OFF_CARD)
  const background = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, rgb(217 119 6 / 0.18), transparent 70%)`

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - bounds.left)
    y.set(event.clientY - bounds.top)
  }

  return { background, handlePointerMove }
}
