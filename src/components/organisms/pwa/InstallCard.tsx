import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { Button } from '@/app/components/ui/button'
import { ActionButton } from '@/components/atoms/ActionButton'
import { CARD_SWAP, FLOATING_CARD } from '@/lib/constants/motion'
import { useStoredChoice } from '@/lib/hooks/useStoredChoice'
import { useInstallPrompt } from '@/lib/pwa/useInstallPrompt'

const SIZES = ['open', 'minimized'] as const

/** Floating invitation to install the app. Closing it leaves a small button behind. */
export function InstallCard() {
  const { isInstalled, manualSteps, install } = useInstallPrompt()
  const [size, setSize] = useStoredChoice('pwa-install-card', SIZES)

  if (isInstalled) return null

  return (
    <div className='fixed right-4 bottom-4 z-50 print:hidden'>
      <AnimatePresence mode='wait'>
        {size === 'open' ? (
          <motion.aside
            key='card'
            aria-label='Install the HoloPlate app'
            {...CARD_SWAP}
            className='relative w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-white/10 bg-ink p-5 text-ink-foreground shadow-2xl shadow-primary/30'>
            <span
              aria-hidden='true'
              className='absolute -top-16 -right-12 size-44 rounded-full bg-paprika-hot/40 blur-3xl'
            />
            <Button
              variant='ghost'
              size='icon'
              aria-label='Minimise install card'
              onClick={() => setSize('minimized')}
              className='absolute top-2 right-2 rounded-full text-ink-muted hover:bg-white/10 hover:text-ink-foreground'>
              <X aria-hidden='true' />
            </Button>
            <div className='relative flex items-center gap-4'>
              <motion.img
                {...FLOATING_CARD}
                src='/pwa-192.png'
                alt=''
                width={64}
                height={64}
                className='size-16 rounded-2xl shadow-lg shadow-black/40'
              />
              <div>
                <p className='font-display text-2xl leading-none tracking-wide uppercase'>
                  Get the app
                </p>
                <p className='mt-1.5 text-sm text-ink-muted'>
                  HoloPlate, one tap from your screen.
                </p>
              </div>
            </div>
            <ActionButton onClick={install} className='mt-4'>
              Install app
            </ActionButton>
            {manualSteps && (
              <p role='status' className='mt-3 text-center text-sm text-ink-muted'>
                {manualSteps}
              </p>
            )}
          </motion.aside>
        ) : (
          <motion.div key='bubble' {...CARD_SWAP} className='relative'>
            <span
              aria-hidden='true'
              className='absolute inset-0 animate-ping rounded-full bg-paprika-hot/40 motion-reduce:hidden'
            />
            <Button
              variant='ghost'
              aria-label='Install the HoloPlate app'
              onClick={() => setSize('open')}
              className='relative size-14 overflow-hidden rounded-full p-0 shadow-xl shadow-primary/40 transition hover:scale-110'>
              <img src='/pwa-192.png' alt='' width={56} height={56} className='size-14' />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
