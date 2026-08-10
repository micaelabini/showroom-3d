'use client'

import { useMemo, useState, useCallback, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useShowroomData, useFloor } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { cn } from '@/lib/utils'
import type { HotspotPosition, UnitData } from '@/types/building'
import UnitHoverCard from './ui/UnitHoverCard'

interface FloorPlanSVGProps {
  floorId: string | null
  onUnitSelect: (unitId: string) => void
}

interface ResolvedHotspot {
  hotspot: HotspotPosition
  unit: UnitData
}

function Hotspot({
  hotspot,
  status,
  isFiltered,
  onHoverStart,
  onHoverEnd,
  onClick,
}: {
  hotspot: HotspotPosition
  status: 'available' | 'reserved' | 'sold'
  isFiltered: boolean
  onHoverStart: () => void
  onHoverEnd: () => void
  onClick: () => void
}) {
  const colors = {
    available: isFiltered
      ? 'bg-emerald-400 border-emerald-300 shadow-lg shadow-emerald-400/30'
      : 'bg-emerald-200 border-emerald-100',
    reserved: isFiltered
      ? 'bg-amber-400 border-amber-300 shadow-lg shadow-amber-400/30'
      : 'bg-amber-200 border-amber-100',
    sold: 'bg-zinc-300 border-zinc-200',
  }

  return (
    <button
      type="button"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onClick}
      className={cn(
        'absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-200 cursor-pointer',
        isFiltered ? 'h-8 w-8' : 'h-6 w-6 opacity-50',
        colors[status],
        isFiltered && 'hover:scale-110 hover:shadow-xl',
      )}
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
      aria-label={`Unit ${hotspot.unitId}`}
    />
  )
}

export default function FloorPlanSVG({ floorId, onUnitSelect }: FloorPlanSVGProps) {
  const buildingData = useShowroomData()
  const floor = useFloor(floorId)
  const filteredUnitIds = useShowroomStore((s) => s.filteredUnitIds)
  const filterScope = useShowroomStore((s) => s.filterScope)
  const [hoveredUnitId, setHoveredUnitId] = useState<string | null>(null)
  const [hoveredPosition, setHoveredPosition] = useState<{ x: number; y: number } | null>(null)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const resolvedHotspots = useMemo<ResolvedHotspot[]>(() => {
    if (!floor?.hotspots) return []

    return floor.hotspots
      .map((hotspot): ResolvedHotspot | null => {
        const unit = buildingData.floors
          .flatMap((f) => f.units)
          .find((u) => u.id === hotspot.unitId)
        return unit ? { hotspot, unit } : null
      })
      .filter((item): item is ResolvedHotspot => item !== null)
  }, [buildingData, floor])

  const handleHoverStart = useCallback((unitId: string, position: { x: number; y: number }) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
    setHoveredUnitId(unitId)
    setHoveredPosition(position)
  }, [])

  const handleHoverEnd = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredUnitId(null)
      setHoveredPosition(null)
    }, 150)
  }, [])

  const handleCardMouseEnter = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }, [])

  const handleCardMouseLeave = useCallback(() => {
    handleHoverEnd()
  }, [handleHoverEnd])

  if (resolvedHotspots.length === 0) return null

  return (
    <div className="absolute inset-0" style={{ pointerEvents: 'none' }}>
      {resolvedHotspots.map(({ hotspot, unit }) => (
        <div
          key={hotspot.unitId}
          className="absolute"
          style={{
            left: `${hotspot.x}%`,
            top: `${hotspot.y}%`,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'auto',
            zIndex: 20,
          }}
        >
          <Hotspot
            hotspot={{ ...hotspot, x: 50, y: 50 }}
            status={unit.status}
            isFiltered={filterScope === 'building' || filteredUnitIds.includes(unit.id)}
            onHoverStart={() => handleHoverStart(hotspot.unitId, { x: hotspot.x, y: hotspot.y })}
            onHoverEnd={handleHoverEnd}
            onClick={() => onUnitSelect(hotspot.unitId)}
          />
        </div>
      ))}

      <AnimatePresence>
        {hoveredUnitId && hoveredPosition && (
          <div
            key="hover-card-wrapper"
            className="absolute"
            style={{
              left: `${hoveredPosition.x}%`,
              top: `${hoveredPosition.y}%`,
              zIndex: 100,
              pointerEvents: 'auto',
            }}
          >
            <UnitHoverCard
              unitId={hoveredUnitId}
              floorName={floor?.name || ''}
              position={hoveredPosition}
              onSelect={() => {
                onUnitSelect(hoveredUnitId)
                setHoveredUnitId(null)
                setHoveredPosition(null)
              }}
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={handleCardMouseLeave}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
