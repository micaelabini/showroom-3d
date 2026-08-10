'use client'

// ─── PROYECTO: BuildingPopup ───
// Popup con info del edificio al hacer hover sobre el SVG
// Mismo estilo que UnitPopup - Solo muestra el nombre del edificio + botón Ingresar

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from '@/i18n'
import { ArrowRight } from 'lucide-react'

interface BuildingPopupProps {
  visible: boolean
  buildingName: string
  onEnter: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}

export default memo(function BuildingPopup({
  visible,
  buildingName,
  onEnter,
  onMouseEnter,
  onMouseLeave,
}: BuildingPopupProps) {
  const { t } = useTranslation()

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="pointer-events-auto fixed z-50 w-64 rounded-2xl border border-zinc-200/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl"
          style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <h3 className="mb-3 text-lg font-semibold text-zinc-900 text-center">{buildingName}</h3>

          <button
            onClick={onEnter}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            {t('enter')}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
})
