'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Map, Orbit, MessageCircle } from 'lucide-react'
import { useShowroomStore } from '@/stores/showroom'
import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'
import { cn } from '@/lib/utils'
import ContactModal from './ContactModal'

const GRADIENT_PAIRS = [
  'from-blue-400 to-blue-600',
  'from-emerald-400 to-emerald-600',
  'from-violet-400 to-violet-600',
  'from-amber-400 to-amber-600',
  'from-rose-400 to-rose-600',
  'from-cyan-400 to-cyan-600',
  'from-indigo-400 to-indigo-600',
  'from-teal-400 to-teal-600',
  'from-purple-400 to-purple-600',
  'from-pink-400 to-pink-600',
  'from-orange-400 to-orange-600',
  'from-sky-400 to-sky-600',
  'from-lime-400 to-lime-600',
  'from-red-400 to-red-600',
  'from-fuchsia-400 to-fuchsia-600',
  'from-yellow-400 to-yellow-600',
]

function generateGradient(unitId: string): string {
  let hash = 0
  for (let i = 0; i < unitId.length; i++) {
    hash = ((hash << 5) - hash + unitId.charCodeAt(i)) | 0
  }
  return GRADIENT_PAIRS[Math.abs(hash) % GRADIENT_PAIRS.length]
}

function formatPrice(price: number, currency: string, locale: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(price)
}

export default function UnitInfo() {
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const viewMode = useShowroomStore((s) => s.viewMode)
  const setViewMode = useShowroomStore((s) => s.setViewMode)
  const setInteriorView = useShowroomStore((s) => s.setInteriorView)
  const config = useShowroomConfig()
  const { t } = useTranslation()
  const [showContact, setShowContact] = useState(false)
  const unit = useUnit(selectedUnit)
  const isInInterior = viewMode === 'interior'

  const typeLabels: Record<string, string> = {
    studio: t('type.studio'),
    apartment: t('type.apartment'),
    penthouse: t('type.penthouse'),
  }

  return (
    <AnimatePresence>
      {unit && !isInInterior && (
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed right-0 top-0 z-50 flex h-dvh items-center pr-8"
        >
          <div className="w-80 rounded-2xl border border-zinc-200/60 bg-white/90 p-0 shadow-lg backdrop-blur-xl overflow-hidden">
            <div className={cn('h-36 bg-gradient-to-br', generateGradient(unit.id))}>
              <div className="flex h-full items-end p-4">
                <div>
                  <p className="text-xs font-medium text-white/80 uppercase tracking-wide">{typeLabels[unit.type]}</p>
                  <h3 className="text-2xl font-semibold text-white">{unit.name}</h3>
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-semibold text-zinc-900">
                    {formatPrice(unit.price, unit.currency, config.locale)}
                  </span>
                  <p className="text-xs text-zinc-400">{formatPrice(unit.pricePerM2, unit.currency, config.locale)}/{t('spec.area')}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium',
                    unit.status === 'available' && 'bg-emerald-50 text-emerald-700',
                    unit.status === 'reserved' && 'bg-amber-50 text-amber-700',
                    unit.status === 'sold' && 'bg-zinc-100 text-zinc-500',
                  )}>
                    {t(`status.${unit.status}` as 'status.available')}
                  </span>
                  {unit.status === 'available' && (
                    <span className="text-xs text-zinc-400">{formatPrice(unit.expenses, unit.currency, config.locale)}</span>
                  )}
                </div>
              </div>

              <div className="mb-3 grid grid-cols-4 gap-2">
                <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                  <p className="text-base font-semibold text-zinc-900">{unit.area}</p>
                  <p className="text-xs text-zinc-400">{t('spec.area')}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                  <p className="text-base font-semibold text-zinc-900">{unit.bedrooms}</p>
                  <p className="text-xs text-zinc-400">{t('spec.bedrooms')}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                  <p className="text-base font-semibold text-zinc-900">{unit.bathrooms}</p>
                  <p className="text-xs text-zinc-400">{t('spec.bathrooms')}</p>
                </div>
                <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                  <p className="text-base font-semibold text-zinc-900">{unit.orientation}</p>
                  <p className="text-xs text-zinc-400">{t('spec.orientation')}</p>
                </div>
              </div>

              <p className="mb-3 text-xs leading-relaxed text-zinc-500 line-clamp-2">{unit.description}</p>

              {unit.amenities.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {unit.amenities.map((a) => (
                    <span key={a} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/60 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-medium text-zinc-500 tracking-wide">
                      <span className="h-1 w-1 rounded-full bg-zinc-300" />
                      {a}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => { setViewMode('interior'); setInteriorView('plan') }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                >
                  <Map className="h-4 w-4" />
                  {t('action.plan')}
                </button>
                <button
                  onClick={() => { setViewMode('interior'); setInteriorView('tour360') }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <Orbit className="h-4 w-4" />
                  {t('action.tour')}
                </button>
              </div>
              <button
                onClick={() => setShowContact(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                <MessageCircle className="h-4 w-4" />
                {t('action.inquire')}
              </button>
            </div>
          </div>
          <ContactModal unitId={showContact ? unit.id : null} onClose={() => setShowContact(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
