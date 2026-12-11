import { useEffect, useState } from 'react'

/** Shows the back camera (or a laptop's webcam) in a video element, and stops it on close. */
export function useCamera(video: HTMLVideoElement | null) {
  const [error, setError] = useState('')

  useEffect(() => {
    if (!video) return undefined
    // Browsers only offer the camera on https or localhost.
    if (!navigator.mediaDevices) {
      setError('The camera needs a secure (https) address.')
      return undefined
    }
    let stream: MediaStream | undefined
    let isClosed = false
    const stop = (target?: MediaStream) => target?.getTracks().forEach(track => track.stop())

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      .then(next => {
        if (isClosed) return stop(next)
        stream = next
        video.srcObject = next
        return video.play()
      })
      .catch(() => setError('Allow camera access to see the dish in your room.'))

    return () => {
      isClosed = true
      stop(stream)
    }
  }, [video])

  return error
}
