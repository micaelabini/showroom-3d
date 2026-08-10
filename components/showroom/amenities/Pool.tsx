'use client'

// ─── PROYECTO: Pileta climatizada 3D ───
// Ajustar dimensiones, colores y posición según el proyecto

import { useShowroomConfig } from '@/lib/showroom-context'

interface PoolProps {
  position?: [number, number, number]
  scale?: number
}

export default function Pool({ position = [0, 0, 0], scale = 1 }: PoolProps) {
  const config = useShowroomConfig()
  const { baseY, floorHeight, floorsCount } = config.geometry
  const roofY = baseY + (floorsCount - 1) * floorHeight + 0.08

  const pw = 2.4 * scale
  const pd = 1.2 * scale

  return (
    <group position={[position[0], roofY + 0.02, position[2]]}>
      <mesh>
        <boxGeometry args={[pw + 0.2, 0.06, pd + 0.2]} />
        <meshPhysicalMaterial color="#cbd5e1" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[pw, 0.02, pd]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          roughness={0.05}
          metalness={0}
          envMapIntensity={0.6}
        />
      </mesh>
      <mesh position={[pw * 0.35, 0.04, pd * 0.3]}>
        <boxGeometry args={[0.03, 0.01, 0.03]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}
