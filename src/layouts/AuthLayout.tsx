import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'

import { HoloPlateLogo } from '@/app/components/landing/atoms/HoloPlateLogo'
import { AuthShowcase } from '@/components/organisms/auth'
import { DRIFT, FADE_UP, STAGGER_CONTAINER } from '@/lib/constants/motion'
import { ROUTES } from '@/lib/constants/routes'
import type { PortalKey } from '@/types/auth'

interface AuthLayoutProps {
  portal: PortalKey
  backTo?: string
  backLabel?: string
  children: ReactNode
}

export function AuthLayout({
  portal,
  backTo = ROUTES.PORTALS,
  backLabel = 'All portals',
  children
}: AuthLayoutProps) {
  return (
    <div className='min-h-dvh bg-background font-body lg:grid lg:grid-cols-[1.05fr_1fr]'>
      <AuthShowcase portal={portal} />
      <div className='relative isolate flex min-w-0 flex-col overflow-hidden lg:min-h-dvh'>
        <div aria-hidden='true' className='pointer-events-none absolute inset-0 -z-10'>
          <motion.span
            animate={DRIFT.animate}
            transition={DRIFT.transition}
            className='absolute -top-24 -right-20 size-80 rounded-full bg-accent/20 blur-3xl'
          />
          <motion.span
            animate={DRIFT.animate}
            transition={DRIFT.transition}
            className='absolute -bottom-32 -left-24 size-96 rounded-full bg-primary/10 blur-3xl'
          />
        </div>
        <header className='flex items-center justify-between gap-4 px-6 py-5 sm:px-10'>
          <Link
            to={ROUTES.HOME}
            aria-label='HoloPlate home'
            className='rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            <HoloPlateLogo size={36} animation='idle' />
          </Link>
          <Link
            to={backTo}
            className='group flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'>
            <ArrowLeft
              aria-hidden='true'
              className='size-4 transition-transform group-hover:-translate-x-1'
            />
            {backLabel}
          </Link>
        </header>
        <main className='flex flex-1 items-center justify-center px-6 pt-4 pb-12 sm:px-10'>
          <motion.div
            variants={STAGGER_CONTAINER}
            initial='hidden'
            animate='visible'
            className='w-full max-w-md'>
            <motion.div variants={FADE_UP} className='flex flex-col gap-7'>
              {children}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
