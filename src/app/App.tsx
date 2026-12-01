import { RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { Toaster } from 'sonner'

import { router } from '@/app/router'
import { STALE_TIME } from '@/lib/constants/query'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: STALE_TIME.DEFAULT } }
})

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
