'use client'

// ─── PROYECTO: Jardinera con arbustos 3D ───
// Ajustar dimensiones, colores y cantidad de plantas según el proyecto

import { useShowroomConfig } from '@/lib/showroom-context'

interface GardenProps {
  position?: [number, number, number]
  scale?: number
}

export default function Garden({ position = [0, 0, 0], scale = 1 }: GardenProps) {
  const config = useShowroomConfig()
  const { baseY, floorHeight, floorsCount } = config.geometry
  const roofY = baseY + (floorsCount - 1) * floorHeight + 0.08

  const w = 0.8 * scale
  const d = 0.5 * scale

  return (
    <group position={[position[0], roofY + 0.03, position[2]]}>
      <mesh>
        <boxGeometry args={[w, 0.08, d]} />
        <meshStandardMaterial color="#78716c" roughness={0.9} metalness={0} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[w - 0.06, 0.05, d - 0.06]} />
        <meshStandardMaterial color="#3d6b4d" roughness={0.9} metalness={0} />
      </mesh>
      <mesh position={[w * 0.2, 0.14, 0]}>
        <coneGeometry args={[0.15 * scale, 0.15 * scale, 6]} />
        <meshStandardMaterial color="#4a7d5c" roughness={0.9} metalness={0} />
      </mesh>
      <mesh position={[-w * 0.15, 0.12, 0.06]}>
        <coneGeometry args={[0.1 * scale, 0.12 * scale, 6]} />
        <meshStandardMaterial color="#5a8d6c" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  )
}
