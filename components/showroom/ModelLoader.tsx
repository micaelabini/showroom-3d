'use client'

// ─── PROYECTO: Cargador de modelos 3D ───
// Soporta GLB, GLTF, FBX
// Los archivos van en /public/models/
// Ejemplo: config.models = [{ id: 'building', src: '/models/building.glb', format: 'glb' }]

import { Suspense, useRef, useMemo } from 'react'
import { useGLTF, useFBX } from '@react-three/drei'
import type { Group } from 'three'
import type { SceneModel } from '@/types/model'

function LoadedModel({ src, format, position, rotation, scale }: SceneModel) {
  const ref = useRef<Group>(null)

  let scene
  switch (format) {
    case 'glb':
    case 'gltf': {
      const gltf = useGLTF(src)
      scene = gltf.scene
      break
    }
    case 'fbx': {
      const fbx = useFBX(src)
      scene = fbx
      break
    }
    default:
      return null
  }

  const clonedScene = useMemo(() => scene.clone(), [scene])

  const s: [number, number, number] =
    typeof scale === 'number' ? [scale, scale, scale] : (scale ?? [1, 1, 1])

  return (
    <group ref={ref} position={position} rotation={rotation} scale={s}>
      <primitive object={clonedScene} />
    </group>
  )
}

function ModelFallback() {
  return null
}

export default function SceneModelRenderer({ models }: { models: SceneModel[] }) {
  if (models.length === 0) return null

  return (
    <>
      {models.map((model) => (
        <Suspense key={model.id} fallback={<ModelFallback />}>
          <LoadedModel {...model} />
        </Suspense>
      ))}
    </>
  )
}
