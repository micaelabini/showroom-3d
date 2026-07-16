'use client'

// ─── PROYECTO: Marquesina de entrada 3D ───
// Ajustar dimensiones y materiales según el proyecto

import { useShowroomConfig } from '@/lib/showroom-context'

interface EntranceProps {
  position?: [number, number, number]
  scale?: number
}

export default function Entrance({ position = [0, 0, 0], scale = 1 }: EntranceProps) {
  const config = useShowroomConfig()
  const { baseY } = config.geometry
  const y = baseY + 0.08

  return (
    <group position={[position[0], y, position[2]]}>
      <mesh>
        <planeGeometry args={[2.5 * scale, 0.2]} />
        <meshPhysicalMaterial color="#52525b" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[-0.7 * scale, 0, 0]}>
        <planeGeometry args={[0.04, 0.35]} />
        <meshPhysicalMaterial color="#71717a" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0.7 * scale, 0, 0]}>
        <planeGeometry args={[0.04, 0.35]} />
        <meshPhysicalMaterial color="#71717a" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <planeGeometry args={[2.5 * scale, 0.02]} />
        <meshPhysicalMaterial color="#a8a29e" roughness={0.6} metalness={0.2} />
      </mesh>
    </group>
  )
}
