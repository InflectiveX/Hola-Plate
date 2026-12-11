import { useEffect, useState } from 'react'

import type { InstallPromptEvent } from '@/types/pwa'

const isInstalledApp = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  ('standalone' in navigator && navigator.standalone === true)

// `standalone` exists only on iOS, which has no install dialog to open.
const getManualSteps = () =>
  'standalone' in navigator
    ? 'Tap Share, then "Add to Home Screen".'
    : 'Open your browser menu and choose "Install app".'

/** `install` opens the browser's dialog, or sets `manualSteps` where there is none. */
export function useInstallPrompt() {
  const [isInstalled, setIsInstalled] = useState(isInstalledApp)
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null)
  const [manualSteps, setManualSteps] = useState<string | null>(null)

  useEffect(() => {
    const keepPrompt = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as InstallPromptEvent)
      setManualSteps(null)
    }
    const markInstalled = () => setIsInstalled(true)

    window.addEventListener('beforeinstallprompt', keepPrompt)
    window.addEventListener('appinstalled', markInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', keepPrompt)
      window.removeEventListener('appinstalled', markInstalled)
    }
  }, [])

  const install = () => {
    if (!promptEvent) {
      setManualSteps(getManualSteps())
      return
    }
    // The browser allows each event to be used once.
    setPromptEvent(null)
    void promptEvent.prompt()
  }

  return { isInstalled, manualSteps, install }
}
