'use client'

// ─── PROYECTO: RightFloorMenu ───
// Selector de pisos vertical en el lado derecho
// Reemplaza al FloorSelector anterior (3D) para uso en vista 2D

import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { cn } from '@/lib/utils'

export default function RightFloorMenu() {
  const buildingData = useShowroomData()
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectFloor = useShowroomStore((s) => s.selectFloor)

  const floors = buildingData.floors.filter((f) => f.level > 0).reverse()

  return (
    <nav className="fixed right-8 top-1/2 z-50 -translate-y-1/2 flex flex-col gap-2">
      {floors.map((floor) => (
        <button
          key={floor.id}
          onClick={() => selectFloor(floor.id)}
          className={cn(
            'relative h-10 w-10 rounded-full border text-xs font-medium transition-all duration-300',
            selectedFloor === floor.id
              ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm'
              : 'border-zinc-200/60 bg-white/70 text-zinc-500 hover:border-zinc-400 hover:text-zinc-800 backdrop-blur-sm',
          )}
        >
          {floor.level}
        </button>
      ))}
    </nav>
  )
}
