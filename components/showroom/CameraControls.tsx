'use client'

import { useRef, useEffect } from 'react'
import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { Vector3, PerspectiveCamera } from 'three'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomConfig } from '@/lib/showroom-context'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

export default function CameraControls() {
  const controlsRef = useRef<OrbitControlsImpl>(null!)
  const { camera } = useThree()
  const config = useShowroomConfig()
  const viewMode = useShowroomStore((s) => s.viewMode)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const isPlan = viewMode === 'interior' && interiorView === 'plan'
  const isTour = viewMode === 'interior' && interiorView === 'tour360'
  const isBuilding = viewMode === 'building'

  useEffect(() => {
    if (isTour) {
      camera.position.set(...config.camera.tour360.position)
      ;(camera as PerspectiveCamera).fov = config.camera.tour360.fov
      camera.updateProjectionMatrix()
      return
    }

    const controls = controlsRef.current
    if (!controls) return

    if (isBuilding) {
      camera.position.set(...config.camera.building.position)
      ;(camera as PerspectiveCamera).fov = config.camera.building.fov
      camera.updateProjectionMatrix()
      controls.target.copy(new Vector3(...config.camera.building.target))
      controls.minDistance = config.camera.building.minDistance
      controls.maxDistance = config.camera.building.maxDistance
      controls.minPolarAngle = config.camera.building.minPolarAngle
      controls.maxPolarAngle = config.camera.building.maxPolarAngle
      controls.enablePan = true
      controls.enableZoom = true
      controls.zoomSpeed = config.camera.building.zoomSpeed
      controls.enableRotate = true
      controls.update()
    } else if (isPlan) {
      camera.position.set(...config.camera.plan.position)
      ;(camera as PerspectiveCamera).fov = config.camera.plan.fov
      camera.updateProjectionMatrix()
      controls.target.copy(new Vector3(...config.camera.plan.target))
      controls.enablePan = false
      controls.enableZoom = false
      controls.enableRotate = false
      controls.update()
    }
  }, [isBuilding, isPlan, isTour, camera, config])

  if (isPlan || isTour) return null

  return (
    <OrbitControls
      ref={controlsRef}
      target={config.camera.building.target}
      enableDamping
      dampingFactor={0.08}
    />
  )
}
