'use client'

import { motion } from 'framer-motion'
import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'

export default function BuildingInfo() {
  const viewMode = useShowroomStore((s) => s.viewMode)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const buildingData = useShowroomData()

  if (viewMode !== 'building') return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed left-1/2 top-20 z-40 -translate-x-1/2 pointer-events-none"
    >
      <div className="pointer-events-auto rounded-2xl border border-zinc-200/50 bg-white/70 px-5 py-3 shadow-sm backdrop-blur-xl transition-opacity duration-500"
        style={{ opacity: selectedUnit ? 0 : 1 }}
      >
        <p className="text-xs leading-relaxed text-zinc-500 max-w-xl line-clamp-1 tracking-wide">
          {buildingData.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {buildingData.amenities.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/60 bg-zinc-50/80 px-2.5 py-0.5 text-[10px] font-medium text-zinc-500 tracking-wide"
            >
              <span className="h-1 w-1 rounded-full bg-zinc-300" />
              {a}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
