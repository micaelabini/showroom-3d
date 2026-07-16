'use client'

// ─── PROYECTO: TopActions ───
// Botones flotantes en la esquina superior izquierda:
// - Menú  (abre SideMenu)
// - Flecha volver (vuelve a la vista anterior)

import { Menu, ArrowLeft } from 'lucide-react'
import { useShowroomStore } from '@/stores/showroom'

interface TopActionsProps {
  onMenuClick: () => void
}

export default function TopActions({ onMenuClick }: TopActionsProps) {
  const goBack = useShowroomStore((s) => s.goBack)
  const viewStage = useShowroomStore((s) => s.viewStage)

  return (
    <div className="fixed left-6 top-6 z-50 flex items-center gap-2">
      <button
        onClick={onMenuClick}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/60 bg-white/85 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white"
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </button>

      {viewStage === 'building' && (
        <button
          onClick={() => goBack()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/60 bg-white/85 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white"
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
