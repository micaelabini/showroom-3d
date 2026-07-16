'use client'

// ─── PROYECTO: FloorButton ───
// Botón "Ingresar" que aparece sobre el edificio al hacer hover

import { motion } from 'framer-motion'
import { useTranslation } from '@/i18n'
import { ArrowRight } from 'lucide-react'

interface FloorButtonProps {
  onClick: () => void
}

export default function FloorButton({ onClick }: FloorButtonProps) {
  const { t } = useTranslation()

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      className="flex items-center gap-3 rounded-full bg-white/95 px-6 py-3 text-sm font-medium text-zinc-900 shadow-2xl backdrop-blur-md transition-colors hover:bg-white"
    >
      {t('enter')}
      <ArrowRight className="h-4 w-4" />
    </motion.button>
  )
}
