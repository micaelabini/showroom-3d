'use client'

// ─── PROYECTO: UnitPopup ───
// Popup con info de la unidad al hacer hover sobre un hotspot
// Muestra: nombre, disponibilidad, 3 features, precio, Tour 360° (opcional), botón Acceder

import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { useTranslation } from '@/i18n'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Compass, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import ContactModal from './ContactModal'

interface UnitPopupProps {
  unitId: string | null
  position: { x: number; y: number } | null
  onClose: () => void
}

function formatPrice(price: number, currency: string, locale: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

const statusColors: Record<string, string> = {
  available: 'bg-emerald-100 text-emerald-700',
  reserved: 'bg-amber-100 text-amber-700',
  sold: 'bg-zinc-100 text-zinc-500',
}

export default function UnitPopup({ unitId, position, onClose }: UnitPopupProps) {
  const unit = useUnit(unitId)
  const config = useShowroomConfig()
  const { t } = useTranslation()
  const selectUnit = useShowroomStore((s) => s.selectUnit)
  const [showContact, setShowContact] = useState(false)

  if (!unit || !position) return null

  const statusLabel = t(`status.${unit.status}` as 'status.available')

  return (
    <>
      <AnimatePresence>
        <motion.div
          key={unit.id}
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.97 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="pointer-events-auto fixed z-50 w-64 rounded-2xl border border-zinc-200/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl"
          style={{ left: position.x + 24, top: position.y - 8 }}
          onMouseLeave={onClose}
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">{unit.name}</h3>
            <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium', statusColors[unit.status])}>
              {statusLabel}
            </span>
          </div>

          <div className="mb-3 space-y-1.5">
            {unit.characteristics.map((c, i) => (
              <p key={i} className="text-xs text-zinc-600">{c}</p>
            ))}
          </div>

          {unit.price > 0 && (
            <p className="mb-3 text-lg font-semibold text-zinc-900">
              {formatPrice(unit.price, unit.currency, config.locale)}
            </p>
          )}

          <div className="space-y-2">
            {unit.tour360Url && (
              <button
                onClick={() => { selectUnit(unit.id); setShowContact(true) }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
              >
                <Compass className="h-3.5 w-3.5" />
                {t('action.tour')}
              </button>
            )}

            <button
              onClick={() => { selectUnit(unit.id); onClose() }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
            >
              {t('action.inquire')}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {unit.price === 0 && (
              <button
                onClick={() => { selectUnit(unit.id); setShowContact(true) }}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t('contact.title')}
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
      <ContactModal unitId={showContact ? unit.id : null} onClose={() => setShowContact(false)} />
    </>
  )
}
