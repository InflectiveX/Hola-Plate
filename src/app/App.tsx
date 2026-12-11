import { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'sonner'

import { router } from '@/app/router'
import { InstallCard } from '@/components/organisms/pwa/InstallCard'
import { watchPwa } from '@/lib/pwa/watchPwa'
import { queryClient } from '@/lib/queryClient'

export default function App() {
  // Runs after the Toaster has mounted, so an "offline at launch" toast is not lost.
  useEffect(watchPwa, [])

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion='user'>
        <div className='size-full'>
          <RouterProvider router={router} />
        </div>
        <Toaster richColors position='top-right' />
        <InstallCard />
      </MotionConfig>
    </QueryClientProvider>
  )
}
