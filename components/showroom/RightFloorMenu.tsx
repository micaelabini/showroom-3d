'use client'

import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function RightFloorMenu() {
  const buildingData = useShowroomData()
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const isTransitioning = useShowroomStore((s) => s.isTransitioning)

  const floors = buildingData.floors.filter((f) => f.level > 0).reverse()

  return (
    <>
      <nav className="fixed right-0 top-0 bottom-0 z-40 flex flex-col items-center justify-center w-12 bg-white/90 border-l border-stone-100">
        <div className="flex flex-col items-center gap-1">
          {floors.map((floor) => (
            <button
              key={floor.id}
              onClick={() => selectFloor(floor.id)}
              disabled={isTransitioning}
              className={cn(
                'relative h-9 w-9 rounded-lg text-caption font-semibold transition-all duration-200',
                selectedFloor === floor.id
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200 hover:text-stone-700',
                isTransitioning && 'opacity-50 cursor-not-allowed',
              )}
            >
              {floor.level}
            </button>
          ))}
        </div>
      </nav>

      <div className="fixed right-14 bottom-6 z-40 flex flex-col gap-1">
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-600 shadow-sm transition-colors hover:bg-stone-50"
          aria-label="Zoom in"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-stone-200 text-stone-600 shadow-sm transition-colors hover:bg-stone-50"
          aria-label="Zoom out"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>
    </>
  )
}
