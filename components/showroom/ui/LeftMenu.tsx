'use client'

// ─── PROYECTO: LeftMenu colapsable ───
// Menú de navegación izquierdo: Intro, Edificio, Plantas, Disponibilidad
// Se puede colapsar/expandir con un botón

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Building2, Layers, BarChart3 } from 'lucide-react'
import { useShowroomData } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { cn } from '@/lib/utils'

interface LeftMenuProps {
  onNavigate: (section: 'intro' | 'building' | 'floors' | 'availability') => void
}

const items = [
  { id: 'intro' as const, icon: Home, label: 'Intro' },
  { id: 'building' as const, icon: Building2, label: 'Edificio' },
  { id: 'floors' as const, icon: Layers, label: 'Plantas' },
  { id: 'availability' as const, icon: BarChart3, label: 'Disponibilidad' },
]

export default function LeftMenu({ onNavigate }: LeftMenuProps) {
  const [collapsed, setCollapsed] = useState(false)
  const buildingData = useShowroomData()
  const selectFloor = useShowroomStore((s) => s.selectFloor)

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed left-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/60 bg-white/80 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white"
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </button>
    )
  }

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed left-6 top-6 bottom-6 z-50 flex w-64 flex-col rounded-2xl border border-zinc-200/60 bg-white/85 p-5 shadow-lg backdrop-blur-xl"
    >
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-zinc-400">{buildingData.address}</p>
          <h2 className="text-base font-light text-zinc-900">{buildingData.name}</h2>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex flex-col gap-1.5">
        {items.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => {
              if (id === 'floors' || id === 'building') {
                const firstFloor = buildingData.floors.find((f) => f.level > 0)
                if (firstFloor) selectFloor(firstFloor.id)
              }
              onNavigate(id)
            }}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors',
              'hover:bg-zinc-100 hover:text-zinc-900',
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-zinc-200/60">
        <p className="text-[10px] text-zinc-400 tracking-wider uppercase">Aurora Tower</p>
      </div>
    </motion.aside>
  )
}
