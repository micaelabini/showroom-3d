'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { Suspense, useMemo } from 'react'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomConfig } from '@/lib/showroom-context'
import Building from './Building'
import BuildingAmenities from './BuildingAmenities'
import UnitInterior from './UnitInterior'
import CameraControls from './CameraControls'
import RoomCameraAnimator from './RoomCameraAnimator'
import SceneModelRenderer from './ModelLoader'

function SceneEnvironment() {
  const config = useShowroomConfig()

  const trees = useMemo(
    () =>
      config.trees.map((pos, i) => (
        <group key={`tree-${i}`} position={pos}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 0.7]} />
            <meshStandardMaterial color="#63564a" roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <coneGeometry args={[0.5, 0.8, 6]} />
            <meshStandardMaterial color="#3d6b4d" roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[0.15, 1.5, -0.1]}>
            <coneGeometry args={[0.35, 0.6, 6]} />
            <meshStandardMaterial color="#4a7d5c" roughness={0.9} metalness={0} />
          </mesh>
        </group>
      )),
    [config.trees],
  )

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, config.geometry.baseY + 0.01, 0]}>
        <circleGeometry args={[9, 64]} />
        <meshPhysicalMaterial
          color="#6b6560"
          roughness={0.7}
          metalness={0.15}
          envMapIntensity={0.3}
          transparent
          opacity={0.6}
        />
      </mesh>
      {trees}
    </group>
  )
}

export default function Scene() {
  const config = useShowroomConfig()
  const viewMode = useShowroomStore((s) => s.viewMode)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const baseY = config.geometry.baseY

  return (
    <Canvas
      camera={{
        position: viewMode === 'interior' ? [3, 3, 3] : config.camera.building.position,
        fov: config.camera.building.fov,
        near: 0.1,
        far: 50,
      }}
      gl={{ antialias: true, toneMapping: 4, toneMappingExposure: 1.1 }}
      dpr={[1, 2]}
    >
      <color attach="background" args={[config.theme.background]} />

      <fog attach="fog" args={[config.theme.fogColor, config.theme.fogNear, config.theme.fogFar]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[8, 12, 6]} intensity={1.5} castShadow />
      <directionalLight position={[-6, 8, -6]} intensity={0.5} color="#b4c6e7" />
      <directionalLight position={[0, 3, 10]} intensity={0.3} />
      <directionalLight position={[-5, 4, -8]} intensity={0.6} color="#f5d4b8" />

      <Suspense fallback={null}>
        {viewMode === 'interior' && interiorView === 'tour360' && <UnitInterior />}
        {viewMode === 'building' && <Building />}
        {viewMode === 'building' && <SceneEnvironment />}
        {viewMode === 'building' && <BuildingAmenities />}
        {config.models.length > 0 && <SceneModelRenderer models={config.models} />}
        <CameraControls />
        <RoomCameraAnimator />
        {viewMode === 'building' && (
          <ContactShadows
            position={[0, config.geometry.baseY, 0]}
            opacity={0.4}
            scale={14}
            blur={3.5}
            far={5}
          />
        )}
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  )
}
