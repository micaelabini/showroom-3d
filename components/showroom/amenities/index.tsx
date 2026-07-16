'use client'

// ─── PROYECTO: Renderer de amenities 3D ───
// Lee la config y renderiza los amenities correspondientes
// Para agregar un nuevo tipo de amenity, crear el componente y mapearlo aquí

import { useShowroomConfig } from '@/lib/showroom-context'
import type { AmenityItem, AmenityType } from '@/types/config'
import Pool from './Pool'
import Gym from './Gym'
import Deck from './Deck'
import Garden from './Garden'
import Entrance from './Entrance'

const amenityComponents: Record<AmenityType, React.ComponentType<{ position?: [number, number, number]; scale?: number }>> = {
  pool: Pool,
  gym: Gym,
  deck: Deck,
  garden: Garden,
  entrance: Entrance,
  parking: Entrance, // Fallback — reemplazar con componente propio
}

function AmenityItemRenderer({ item }: { item: AmenityItem }) {
  const Component = amenityComponents[item.type]
  if (!Component) return null

  return (
    <Component
      position={item.position}
      scale={item.scale}
    />
  )
}

export default function AmenityRenderer() {
  const config = useShowroomConfig()

  return (
    <group>
      {config.amenities.map((item, i) => (
        <AmenityItemRenderer key={`${item.type}-${i}`} item={item} />
      ))}
    </group>
  )
}
