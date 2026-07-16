'use client'

// ─── PROYECTO: BackButton ───
// Botón de flecha para volver atrás
// Siempre visible en todas las pantallas (excepto el splash)

import { ArrowLeft } from 'lucide-react'

interface BackButtonProps {
  onClick: () => void
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed left-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/60 bg-white/85 text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white"
      aria-label="Volver atrás"
    >
      <ArrowLeft className="h-4 w-4" />
    </button>
  )
}
