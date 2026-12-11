import { useEffect, useState } from 'react'

export interface ArElement extends HTMLElement {
  canActivateAR: boolean
  activateAR: () => Promise<void>
}

/** Uses the phone's own AR (which places the dish on a surface), else our camera view. */
export function useTableAr() {
  const [element, setElement] = useState<ArElement | null>(null)
  const [isCameraOpen, setCameraOpen] = useState(false)

  useEffect(() => {
    if (!element) return undefined
    const handleStatus = (event: Event) => {
      if ((event as CustomEvent).detail.status === 'failed') setCameraOpen(true)
    }
    element.addEventListener('ar-status', handleStatus)
    return () => element.removeEventListener('ar-status', handleStatus)
  }, [element])

  const openAr = () => {
    if (!element?.canActivateAR) return setCameraOpen(true)
    return void element.activateAR()
  }

  return { setElement, openAr, isCameraOpen, closeCamera: () => setCameraOpen(false) }
}
