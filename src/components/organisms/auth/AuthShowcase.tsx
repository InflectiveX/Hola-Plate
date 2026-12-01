import { AnimatePresence } from 'motion/react'

import { ShowcaseScene } from '@/components/organisms/auth/ShowcaseScene'
import type { PortalKey } from '@/types/auth'

interface AuthShowcaseProps {
  portal: PortalKey
}

export function AuthShowcase({ portal }: AuthShowcaseProps) {
  return (
    <aside className='relative h-64 overflow-hidden bg-ink text-ink-foreground lg:sticky lg:top-0 lg:h-dvh'>
      <AnimatePresence initial={false}>
        <ShowcaseScene key={portal} portal={portal} />
      </AnimatePresence>
    </aside>
  )
}
