'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Minus, RotateCcw } from 'lucide-react'
import { useShowroomStore } from '@/stores/showroom'
import { useUnit } from '@/lib/showroom-context'
import { generateUnitLayout } from '@/lib/layout'

const BASE_SCALE = 100
const MARGIN = 0.3

const roomFillColors: Record<string, string> = {
  living: '#f5ede4',
  bedroom: '#e8edf5',
  bathroom: '#e4f0ec',
  kitchen: '#ede8e0',
  hallway: '#f0eeeb',
}

const roomStrokeColors: Record<string, string> = {
  living: '#d4c4b0',
  bedroom: '#c4d4e8',
  bathroom: '#c0d8d0',
  kitchen: '#d0c8b8',
  hallway: '#d8d5d0',
}

export default function PlanView() {
  const viewMode = useShowroomStore((s) => s.viewMode)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const [zoom, setZoom] = useState(1)

  const unit = useUnit(selectedUnit)

  const rooms = useMemo(
    () => (unit ? generateUnitLayout(unit.bedrooms, unit.bathrooms) : []),
    [unit],
  )

  const { viewBox, svgW, svgH } = useMemo(() => {
    if (rooms.length === 0) return { viewBox: '0 0 5.2 4.7', svgW: 520, svgH: 470 }

    const allX = rooms.flatMap((r) => [r.x, r.x + r.width])
    const allZ = rooms.flatMap((r) => [r.z - r.depth, r.z])
    const minX = Math.min(...allX) - MARGIN
    const maxX = Math.max(...allX) + MARGIN
    const minY = Math.min(...allZ) - MARGIN
    const maxY = Math.max(...allZ) + MARGIN

    return {
      viewBox: `${minX} ${minY} ${maxX - minX} ${maxY - minY}`,
      svgW: Math.round((maxX - minX) * BASE_SCALE),
      svgH: Math.round((maxY - minY) * BASE_SCALE),
    }
  }, [rooms])

  if (viewMode !== 'interior' || interiorView !== 'plan' || !unit || rooms.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-30 flex items-center justify-center pointer-events-none"
    >
      <div
        className="pointer-events-auto relative transition-transform duration-300 ease-out"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox={viewBox}
          width={svgW}
          height={svgH}
          className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white shadow-2xl"
        >
          <rect x={-50} y={-50} width={100} height={100} fill="#f8f7f5" />

          {rooms.map((room) => {
            const backEdge = room.z - room.depth
            return (
              <g key={room.id}>
                <rect
                  x={room.x}
                  y={backEdge}
                  width={room.width}
                  height={room.depth}
                  fill={roomFillColors[room.type] ?? '#f0eeeb'}
                  stroke={roomStrokeColors[room.type] ?? '#d8d5d0'}
                  strokeWidth={0.02}
                  rx={0.03}
                />
                <text
                  x={room.x + room.width / 2}
                  y={backEdge + room.depth / 2 - 0.06}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={0.16}
                  fill="#57534e"
                  fontFamily="Geist, system-ui, sans-serif"
                  fontWeight={500}
                >
                  {room.name}
                </text>
                <text
                  x={room.x + room.width / 2}
                  y={backEdge + room.depth / 2 + 0.14}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={0.12}
                  fill="#a8a29e"
                  fontFamily="Geist, system-ui, sans-serif"
                >
                  {(room.width * room.depth).toFixed(1)} m²
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-600 shadow-sm backdrop-blur-sm hover:bg-white transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-600 shadow-sm backdrop-blur-sm hover:bg-white transition-colors"
        >
          <Minus className="h-4 w-4" />
        </button>
        {zoom !== 1 && (
          <button
            onClick={() => setZoom(1)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-600 shadow-sm backdrop-blur-sm hover:bg-white transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>
    </motion.div>
  )
}
