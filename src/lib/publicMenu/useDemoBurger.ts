import { useQuery } from '@tanstack/react-query'
import { Box3, Group, PropertyBinding, Vector3 } from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

import { paintBurgerSurfaces } from '@/app/components/landing/atoms/burgerSurfaces'
import { heroBurger } from '@/app/components/landing/data'
import { publicMenuKeys } from '@/lib/http/queryKeys'

// ModelViewer shows models at 0.28 of their size, so this makes a 14 cm burger in AR.
const MODEL_WIDTH = 0.5

/**
 * The burger file has almost no colour of its own and comes with fries. This paints it like the
 * landing hero, removes the fries, sizes it and sets it on the floor, ready for the AR viewer.
 */
async function buildDemoBurger() {
  const { scene } = await new GLTFLoader().loadAsync(heroBurger.src)
  for (const name of heroBurger.hideNodes ?? []) {
    scene.getObjectByName(PropertyBinding.sanitizeNodeName(name))?.removeFromParent()
  }
  paintBurgerSurfaces(scene)

  const bounds = new Box3().setFromObject(scene)
  const size = bounds.getSize(new Vector3())
  const scale = MODEL_WIDTH / Math.max(size.x, size.z)
  const center = bounds.getCenter(new Vector3())
  scene.scale.setScalar(scale)
  scene.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale)

  const root = new Group().add(scene)
  const glb = await new GLTFExporter().parseAsync(root, { binary: true })
  return URL.createObjectURL(new Blob([glb as ArrayBuffer], { type: 'model/gltf-binary' }))
}

export function useDemoBurger() {
  return useQuery({
    queryKey: publicMenuKeys.demoModel(),
    queryFn: buildDemoBurger,
    // Built once per visit: a rebuild would leave the old blob in memory.
    staleTime: Infinity,
    gcTime: Infinity
  })
}
