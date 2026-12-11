import { RouterProvider } from 'react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'sonner'

import { router } from '@/app/router'
import { queryClient } from '@/lib/queryClient'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion='user'>
        <div className='size-full'>
          <RouterProvider router={router} />
        </div>
        <Toaster richColors position='top-right' />
      </MotionConfig>
    </QueryClientProvider>
  )
}
