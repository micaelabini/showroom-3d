'use client'

// ─── PROYECTO: Solárium / Deck de madera 3D ───
// Ajustar dimensiones y material según el proyecto

import { useShowroomConfig } from '@/lib/showroom-context'

interface DeckProps {
  position?: [number, number, number]
  scale?: number
}

export default function Deck({ position = [0, 0, 0], scale = 1 }: DeckProps) {
  const config = useShowroomConfig()
  const { baseY, floorHeight, floorsCount, floorWidth, floorDepth } = config.geometry
  const roofY = baseY + (floorsCount - 1) * floorHeight + 0.08

  return (
    <group position={[position[0], roofY, position[2]]}>
      <mesh position={[0, -0.01, 0]}>
        <planeGeometry args={[floorWidth - 0.6, floorDepth - 0.6]} />
        <meshPhysicalMaterial color="#a39686" roughness={0.85} metalness={0} />
      </mesh>
      <mesh position={[0, -0.005, 0.3]}>
        <planeGeometry args={[2.8 * scale, 1.6 * scale]} />
        <meshPhysicalMaterial color="#c4a882" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  )
}
