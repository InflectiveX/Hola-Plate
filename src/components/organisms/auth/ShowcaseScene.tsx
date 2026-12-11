import { motion } from 'motion/react'

import { KineticHeadline, LiveCard, SlideControls } from '@/components/molecules/auth'
import { SCENE_FADE, SLIDE_IMAGE, SLIDE_IMAGE_TIMING } from '@/lib/constants/motion'
import { PORTALS } from '@/lib/constants/portals'
import { SHOWCASE_SLIDES } from '@/lib/constants/showcase'
import { usePointerParallax } from '@/lib/hooks/usePointerParallax'
import { useSlideshow } from '@/lib/hooks/useSlideshow'
import type { PortalKey } from '@/types/auth'

interface ShowcaseSceneProps {
  portal: PortalKey
}

export function ShowcaseScene({ portal }: ShowcaseSceneProps) {
  const slides = SHOWCASE_SLIDES[portal]
  const { activeIndex, isPaused, goTo, togglePaused } = useSlideshow(slides.length)
  const { imageX, imageY, cardX, cardY, handlePointerMove, handlePointerLeave } =
    usePointerParallax()
  const slide = slides[activeIndex]

  return (
    <motion.div
      initial={SCENE_FADE.initial}
      animate={SCENE_FADE.animate}
      exit={SCENE_FADE.exit}
      transition={SCENE_FADE.transition}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className='absolute inset-0'>
      <motion.div style={{ x: imageX, y: imageY }} className='absolute -inset-4'>
        {slides.map((item, index) => (
          <motion.img
            key={item.image}
            src={item.image}
            alt={index === activeIndex ? item.imageAlt : ''}
            width={1200}
            height={1600}
            variants={SLIDE_IMAGE}
            initial='hidden'
            animate={index === activeIndex ? 'visible' : 'hidden'}
            transition={SLIDE_IMAGE_TIMING}
            className='absolute inset-0 size-full object-cover'
          />
        ))}
      </motion.div>
      <div
        aria-hidden='true'
        className='absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-paprika-deep/45'
      />
      <div className='relative flex h-full flex-col justify-end gap-4 p-6 lg:gap-7 lg:p-12 xl:p-16'>
        <motion.div style={{ x: cardX, y: cardY }} className='hidden lg:block'>
          <LiveCard icon={PORTALS[portal].icon} title={slide.cardTitle} text={slide.cardText} />
        </motion.div>
        <div className='flex flex-col gap-2 lg:gap-3'>
          <KineticHeadline key={slide.headline} text={slide.headline} />
          <motion.p
            key={slide.caption}
            initial={SCENE_FADE.initial}
            animate={SCENE_FADE.animate}
            transition={SCENE_FADE.transition}
            className='hidden max-w-sm text-lg text-ink-foreground/80 lg:block lg:min-h-14'>
            {slide.caption}
          </motion.p>
        </div>
        <SlideControls
          slides={slides}
          activeIndex={activeIndex}
          isPaused={isPaused}
          onSelect={goTo}
          onTogglePaused={togglePaused}
        />
      </div>
    </motion.div>
  )
}
