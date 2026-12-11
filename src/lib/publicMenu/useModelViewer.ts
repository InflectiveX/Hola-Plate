import { useEffect, useState } from 'react'

/** Download progress and failure of a <model-viewer>. */
export function useModelViewer(url: string) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [hasFailed, setFailed] = useState(false)

  useEffect(() => {
    if (!element) return undefined
    setProgress(0)
    setFailed(false)

    const handleProgress = (event: Event) =>
      setProgress(Math.round((event as CustomEvent).detail.totalProgress * 100))
    const handleError = () => setFailed(true)

    element.addEventListener('progress', handleProgress)
    element.addEventListener('error', handleError)

    return () => {
      element.removeEventListener('progress', handleProgress)
      element.removeEventListener('error', handleError)
    }
  }, [element, url])

  return { ref: setElement, progress, hasFailed }
}
