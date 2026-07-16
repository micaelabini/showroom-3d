'use client'

// ─── PROYECTO: Gimnasio equipado 3D ───
// Ajustar geometría según equipamiento del proyecto

import { useShowroomConfig } from '@/lib/showroom-context'

interface GymProps {
  position?: [number, number, number]
  scale?: number
}

export default function Gym({ position = [0, 0, 0], scale = 1 }: GymProps) {
  const config = useShowroomConfig()
  const { baseY, floorHeight } = config.geometry
  const y = baseY + 2 * floorHeight + 0.25

  return (
    <group position={[position[0], y, position[2]]}>
      <mesh>
        <boxGeometry args={[0.12 * scale, 0.35 * scale, 0.12 * scale]} />
        <meshPhysicalMaterial color="#52525b" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.55 * scale, 0]}>
        <boxGeometry args={[0.4 * scale, 0.04 * scale, 0.15 * scale]} />
        <meshPhysicalMaterial color="#d4d4d8" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0.35 * scale, 0.25 * scale, 0]}>
        <boxGeometry args={[0.04 * scale, 0.45 * scale, 0.04 * scale]} />
        <meshPhysicalMaterial color="#52525b" roughness={0.6} metalness={0.4} />
      </mesh>
    </group>
  )
}
