'use client'

// ─── PROYECTO: TopRightActions ───
// Botones flotantes en la esquina superior derecha: Vista aérea / Ver plantas
// Solo visibles en la vista hero. Desaparecen al entrar al edificio.

import { useTranslation } from '@/i18n'
import { Plane, Layers } from 'lucide-react'

interface TopRightActionsProps {
  visible: boolean
}

export default function TopRightActions({ visible }: TopRightActionsProps) {
  const { t } = useTranslation()

  return (
    <div
      className="fixed right-6 top-6 z-40 flex flex-col gap-2 transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transform: visible ? 'translateX(0)' : 'translateX(20px)',
      }}
    >
      <button
        className="flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-medium text-white tracking-wider uppercase backdrop-blur-md transition-all hover:bg-white hover:text-zinc-900"
      >
        <Plane className="h-3.5 w-3.5" />
        {t('action.aerialView')}
      </button>
      <button
        className="flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-medium text-white tracking-wider uppercase backdrop-blur-md transition-all hover:bg-white hover:text-zinc-900"
      >
        <Layers className="h-3.5 w-3.5" />
        {t('action.floorsGallery')}
      </button>
    </div>
  )
}
