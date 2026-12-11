import { toast } from 'sonner'
import { registerSW } from 'virtual:pwa-register'

import { TIMING } from '@/lib/constants/timing'

const OFFLINE_TOAST_ID = 'pwa-offline'
const UPDATE_TOAST_ID = 'pwa-update'

const showOffline = () => {
  toast.warning('You are offline. What you see may be out of date.', {
    id: OFFLINE_TOAST_ID,
    duration: Infinity,
    dismissible: false
  })
}

const hideOffline = () => {
  toast.dismiss(OFFLINE_TOAST_ID)
}

/** Registers the service worker and reports updates and lost connection. Returns the cleanup. */
export function watchPwa() {
  let timer: ReturnType<typeof setInterval> | undefined

  const updateApp = registerSW({
    // Asks first: a forced reload could lose an order that is being typed.
    onNeedRefresh: () => {
      toast('A new version is available.', {
        id: UPDATE_TOAST_ID,
        duration: Infinity,
        action: { label: 'Reload', onClick: () => void updateApp(true) }
      })
    },
    // Kitchen screens stay open for days, so the browser's own check on page load is not enough.
    onRegisteredSW: (_url, registration) => {
      if (!registration) return
      timer = setInterval(() => {
        // Fails while offline; the next interval tries again.
        registration.update().catch(() => undefined)
      }, TIMING.APP_UPDATE_CHECK_MS)
    }
  })

  window.addEventListener('offline', showOffline)
  window.addEventListener('online', hideOffline)
  if (!navigator.onLine) showOffline()

  return () => {
    clearInterval(timer)
    window.removeEventListener('offline', showOffline)
    window.removeEventListener('online', hideOffline)
  }
}
