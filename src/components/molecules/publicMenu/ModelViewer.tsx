import { createElement, useCallback } from 'react'

import { PlateLoader } from '@/components/shared/PlateLoader'
import { env } from '@/lib/config/env'
import { useModelViewer } from '@/lib/publicMenu/useModelViewer'
import type { ArElement } from '@/lib/publicMenu/useTableAr'

import '@google/model-viewer'

const STYLES = {
  compact: { height: 'min(18rem, 45vh)', borderRadius: 16 },
  large: { height: 'min(52dvh, 32rem)', borderRadius: 16 },
  camera: { height: '100%', position: 'absolute', inset: 0 }
} as const

const BACKDROP = 'radial-gradient(circle at 50% 40%, #fff, #e7e5e4)'

interface ModelViewerProps {
  url: string
  name: string
  variant?: keyof typeof STYLES
  onElement?: (element: ArElement | null) => void
}

/** A dish in 3D. Load it lazily: the library is large. */
export default function ModelViewer({
  url,
  name,
  variant = 'compact',
  onElement
}: ModelViewerProps) {
  const { ref, progress, hasFailed } = useModelViewer(url)
  const isCamera = variant === 'camera'
  const handleElement = useCallback(
    (element: ArElement | null) => {
      ref(element)
      onElement?.(element)
    },
    [ref, onElement]
  )

  if (hasFailed) {
    return (
      <p role='alert' className='rounded-2xl bg-stone-100 p-6 text-center text-sm'>
        The 3D view could not be loaded. Close it and try again.
      </p>
    )
  }

  // createElement because <model-viewer> is a custom element without JSX types.
  return createElement(
    'model-viewer',
    {
      'ref': handleElement,
      // blob: models are built in the browser (the landing demo); the rest come from the API.
      'src': url.startsWith('blob:') ? url : `${env.apiUrl}${url}`,
      'alt': `3D model of ${name}`,
      'camera-controls': true,
      'auto-rotate': isCamera ? undefined : true,
      'camera-orbit': '0deg 60deg auto',
      'touch-action': isCamera ? 'none' : 'pan-y',
      'shadow-intensity': '1',
      'environment-image': 'neutral',
      'ar': true,
      'ar-modes': 'webxr scene-viewer quick-look',
      // shortcut: generated models are about 1 m wide, so this makes a 28 cm dish in AR.
      // Measure each model instead if other sources are allowed.
      'scale': '0.28 0.28 0.28',
      'style': {
        display: 'block',
        width: '100%',
        background: isCamera ? 'transparent' : BACKDROP,
        ...STYLES[variant]
      }
    },
    <div slot='poster' className='flex size-full items-center justify-center'>
      <PlateLoader label={`Plating your dish… ${progress}%`} />
    </div>,
    // The library's own AR button is replaced by ours, which also works without native AR.
    <span slot='ar-button' />
  )
}
