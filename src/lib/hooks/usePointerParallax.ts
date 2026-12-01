import { useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'

import { PARALLAX } from '@/lib/constants/motion'

/** Moves layers with the pointer. Offsets go from -0.5 to 0.5 across the element. */
export function usePointerParallax() {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, PARALLAX.SPRING)
  const y = useSpring(pointerY, PARALLAX.SPRING)

  const imageX = useTransform(x, value => value * PARALLAX.IMAGE_SHIFT)
  const imageY = useTransform(y, value => value * PARALLAX.IMAGE_SHIFT)
  const cardX = useTransform(x, value => value * PARALLAX.CARD_SHIFT)
  const cardY = useTransform(y, value => value * PARALLAX.CARD_SHIFT)

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return { imageX, imageY, cardX, cardY, handlePointerMove, handlePointerLeave }
}
