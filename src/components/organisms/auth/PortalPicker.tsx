import { motion } from 'motion/react'

import { TextLink } from '@/components/atoms'
import { PortalCard } from '@/components/molecules/auth'
import { FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/motion'
import { PORTAL_ORDER, PORTALS } from '@/lib/constants/portals'
import { ROUTES } from '@/lib/constants/routes'
import type { PortalKey } from '@/types/auth'

interface PortalPickerProps {
  activePortal: PortalKey
  onPreview: (portal: PortalKey) => void
}

export function PortalPicker({ activePortal, onPreview }: PortalPickerProps) {
  return (
    <motion.div
      variants={STAGGER_CONTAINER}
      initial='hidden'
      animate='visible'
      className='flex flex-col gap-5'>
      <ul className='flex flex-col gap-3'>
        {PORTAL_ORDER.map(key => (
          <PortalCard
            key={key}
            portal={PORTALS[key]}
            isActive={key === activePortal}
            onPreview={() => onPreview(key)}
          />
        ))}
      </ul>
      <motion.p variants={FADE_UP} className='text-sm text-muted-foreground'>
        Own a restaurant? <TextLink to={ROUTES.REGISTER}>Register it</TextLink>
      </motion.p>
    </motion.div>
  )
}
