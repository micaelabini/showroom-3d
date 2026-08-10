'use client'

import { useState, useMemo, useCallback } from 'react'
import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import type { UnitData } from '@/types/building'

interface UnitMarker {
  unit: UnitData
  floorName: string
  floorLevel: number
  x: number
  y: number
}

const STATUS_COLORS: Record<string, string> = {
  available: 'rgba(74, 222, 128, 0.55)',
  reserved: 'rgba(250, 204, 21, 0.55)',
  sold: 'rgba(248, 113, 113, 0.55)',
}

// PARA NUEVO PROYECTO: Agregar el nivel del piso y su posición Y en la fachada (%)
// La posición Y depende de dónde aparece el piso en la imagen de la fachada del edificio
const FLOOR_Y: Record<number, number> = {
  1: 56,
  2: 47,
  3: 38,
  4: 29,
  5: 20,
  6: 11,
}

const DEPT_POSITIONS: Record<string, number> = {
  a: 46.5,
  b: 48,
  c: 53,
  d: 54.5,
  e: 56,
  f: 57.5,
}

export default function AvailabilityView() {
  const buildingData = useShowroomData()
  const selectUnit = useShowroomStore((s) => s.selectUnit)
  const [hoveredUnit, setHoveredUnit] = useState<UnitMarker | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const unitMarkers = useMemo(() => {
    const markers: UnitMarker[] = []

    buildingData.floors.forEach((floor) => {
      if (floor.level === 0) return
      const yBase = FLOOR_Y[floor.level] ?? 40

      floor.units.forEach((unit) => {
        const letter = unit.name.toLowerCase().replace(/^\d+/, '')
        const xBase = DEPT_POSITIONS[letter] ?? 55

        markers.push({
          unit,
          floorName: floor.name,
          floorLevel: floor.level,
          x: xBase,
          y: yBase,
        })
      })
    })

    return markers
  }, [buildingData])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }, [])

  const handleUnitClick = useCallback(
    (unitId: string) => {
      selectUnit(unitId)
    },
    [selectUnit],
  )

  return (
    <div className="fixed inset-0 z-30 overflow-hidden bg-zinc-900" onMouseMove={handleMouseMove}>
      <img
        src="/media/home-img.jpg"
        alt={buildingData.name}
        className="h-full w-full object-cover"
        draggable={false}
      />

      {unitMarkers.map((marker) => (
        <button
          key={marker.unit.id}
          className="absolute z-10 h-3 w-4 -translate-x-1/2 -translate-y-1/2 rounded-[2px] transition-all hover:scale-150 hover:z-20 cursor-pointer"
          style={{
            left: `${marker.x}%`,
            top: `${marker.y}%`,
            backgroundColor: STATUS_COLORS[marker.unit.status],
            border: '1px solid rgba(255,255,255,0.15)',
          }}
          onMouseEnter={() => setHoveredUnit(marker)}
          onMouseLeave={() => setHoveredUnit(null)}
          onClick={() => handleUnitClick(marker.unit.id)}
        />
      ))}

      {hoveredUnit && (
        <div
          className="pointer-events-none fixed z-50 rounded-lg border border-zinc-200/60 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-xl"
          style={{
            left: mousePos.x + 16,
            top: mousePos.y - 8,
          }}
        >
          <p className="text-xs font-semibold text-zinc-900">{hoveredUnit.floorName}</p>
          <p className="text-[11px] text-zinc-600">{hoveredUnit.unit.name}</p>
        </div>
      )}
    </div>
  )
}
