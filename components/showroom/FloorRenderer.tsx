'use client'

// ─── PROYECTO: FloorRenderer ───
// Muestra la imagen renderizada del piso actual

import { useShowroomData } from '@/lib/showroom-context'

interface FloorRendererProps {
  floorId: string | null
}

export default function FloorRenderer({ floorId }: FloorRendererProps) {
  const buildingData = useShowroomData()
  const floor = floorId ? buildingData.floors.find((f) => f.id === floorId) : null

  if (!floor) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-100">
        <p className="text-sm text-zinc-400">No floor selected</p>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-zinc-900">
      {floor.renderImage ? (
        <img
          src={floor.renderImage}
          alt={floor.name}
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-zinc-100">
          <p className="text-sm text-zinc-400">No render image</p>
        </div>
      )}
    </div>
  )
}
