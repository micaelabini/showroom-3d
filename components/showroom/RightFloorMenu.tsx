'use client'

import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { cn } from '@/lib/utils'

export default function RightFloorMenu() {
  const buildingData = useShowroomData()
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const isTransitioning = useShowroomStore((s) => s.isTransitioning)

  const floors = buildingData.floors.filter((f) => f.level > 0).reverse()

  return (
    <nav className="fixed right-3 top-1/2 z-50 -translate-y-1/2 flex flex-col gap-1.5 sm:right-8 sm:gap-2">
      {floors.map((floor) => (
        <button
          key={floor.id}
          onClick={() => selectFloor(floor.id)}
          disabled={isTransitioning}
          className={cn(
            'relative h-8 w-8 rounded-full border text-[10px] font-medium transition-all duration-300 sm:h-10 sm:w-10 sm:text-xs',
            selectedFloor === floor.id
              ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm'
              : 'border-zinc-200/60 bg-white/70 text-zinc-500 hover:border-zinc-400 hover:text-zinc-800 backdrop-blur-sm',
            isTransitioning && 'opacity-50 cursor-not-allowed',
          )}
        >
          {floor.level}
        </button>
      ))}
    </nav>
  )
}
