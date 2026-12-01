/** Subtle motion presets. `MotionConfig reducedMotion='user'` turns movement off. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const

export const STAGGER_CONTAINER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.08 } }
}

export const FADE_UP = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } }
}

export const WORD_RISE = {
  hidden: { y: '110%', rotate: 4 },
  visible: { y: '0%', rotate: 0, transition: { duration: 0.6, ease: EASE_OUT } }
}

export const CARD_SWAP = {
  initial: { opacity: 0, y: 18, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -14, scale: 0.96 },
  transition: { type: 'spring' as const, stiffness: 260, damping: 22 }
}

export const SCENE_FADE = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.5 }
}

export const SLIDE_IMAGE = {
  hidden: { opacity: 0, scale: 1.14 },
  visible: { opacity: 0.6, scale: 1.03 }
}

export const SLIDE_IMAGE_TIMING = {
  opacity: { duration: 0.9 },
  scale: { duration: 7, ease: 'easeOut' as const }
}

export const SHAKE = {
  animate: { x: [0, -10, 9, -6, 4, 0] },
  transition: { duration: 0.45 }
}

export const DRIFT = {
  animate: { x: [0, 40, -20, 0], y: [0, -30, 25, 0], scale: [1, 1.15, 0.95, 1] },
  transition: { duration: 18, repeat: Infinity, ease: 'easeInOut' as const }
}

export const PARALLAX = {
  SPRING: { stiffness: 80, damping: 20 },
  IMAGE_SHIFT: 22,
  CARD_SHIFT: -36
} as const

export const FLOATING_CARD = {
  animate: { y: [0, -8, 0] },
  transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const }
}

export const STEP_SLIDE = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.25, ease: EASE_OUT }
}
