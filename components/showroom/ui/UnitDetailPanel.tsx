'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Calendar, Check, X, Download, FileText } from 'lucide-react'
import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'
import TourViewer from './TourViewer'
import ContactModal from './ContactModal'
import { SectionLabel, StatCard, StatusBadge } from './primitives'

interface UnitDetailPanelProps {
  unitId: string
  onClose: () => void
}

type TabId = 'info' | 'tour' | 'plan'

export default function UnitDetailPanel({ unitId, onClose }: UnitDetailPanelProps) {
  const unit = useUnit(unitId)
  const config = useShowroomConfig()
  const { t } = useTranslation()
  const [isVisible, setIsVisible] = useState(true)
  const [activeTab, setActiveTab] = useState<TabId>('info')
  const [showContactForm, setShowContactForm] = useState(false)
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const WHATSAPP_MESSAGE_TEMPLATE = (unitName: string, floorLevel: number) =>
    `Hola, estoy interesado en el departamento ${unitName} del piso ${floorLevel}. Quisiera agendar una visita.`

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current)
    }
  }, [])

  if (!unit) return null

  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current)
      hideTimeoutRef.current = null
    }
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current)
    hideTimeoutRef.current = setTimeout(() => {
      setIsVisible(false)
    }, 300)
  }

  const handleWhatsApp = () => {
    const message = WHATSAPP_MESSAGE_TEMPLATE(unit.name, unit.bedrooms + 1)
    const url = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.aside
            key={unit.id}
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="fixed left-0 top-0 bottom-0 z-40 flex w-[calc(100vw-2rem)] max-w-80 flex-col overflow-hidden bg-white shadow-2xl sm:max-w-96"
          >
            <div className="relative h-36 bg-stone-900 flex-shrink-0">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                aria-label="Cerrar panel"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex h-full items-end p-5">
                <div>
                  <StatusBadge status={unit.status} className="mb-2" />
                  <h3 className="text-display text-white">{unit.name}</h3>
                </div>
              </div>
            </div>

            <div className="flex border-b border-stone-100 bg-white flex-shrink-0">
              {(['info', 'tour', 'plan'] as TabId[]).map((tabId) => (
                <button
                  key={tabId}
                  onClick={() => setActiveTab(tabId)}
                  className={cn(
                    'flex-1 py-3 text-caption font-semibold uppercase tracking-wider transition-colors',
                    activeTab === tabId
                      ? 'text-brand border-b-2 border-brand'
                      : 'text-stone-400 hover:text-stone-600',
                  )}
                >
                  {tabId === 'info' && t('detail.info')}
                  {tabId === 'tour' && t('detail.tour')}
                  {tabId === 'plan' && t('detail.plan')}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {activeTab === 'info' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                >
                  <div className="mb-5 grid grid-cols-3 gap-2">
                    <StatCard value={unit.area} label={t('detail.totalArea')} />
                    <StatCard value={unit.coveredArea} label={t('detail.coveredArea')} />
                    <StatCard value={unit.semiCoveredArea} label={t('detail.semiCoveredArea')} />
                  </div>

                  <div className="mb-5 grid grid-cols-3 gap-2">
                    <StatCard value={unit.bedrooms} label={t('spec.bedrooms')} />
                    <StatCard value={unit.bathrooms} label={t('spec.bathrooms')} />
                    <StatCard value={unit.rooms} label={t('detail.rooms')} />
                  </div>

                  <div className="mb-5 grid grid-cols-2 gap-2">
                    <div className="rounded-lg bg-stone-50 p-3">
                      <p className="text-caption text-stone-400 mb-0.5">{t('detail.orientation')}</p>
                      <p className="text-body font-medium text-stone-700">{unit.orientation}</p>
                    </div>
                    <div className="rounded-lg bg-stone-50 p-3">
                      <p className="text-caption text-stone-400 mb-0.5">{t('detail.view')}</p>
                      <p className="text-body font-medium text-stone-700">{unit.view}</p>
                    </div>
                  </div>

                  {unit.description && (
                    <p className="mb-5 text-body text-stone-500">{unit.description}</p>
                  )}

                  {unit.characteristics.length > 0 && (
                    <div className="mb-5">
                      <SectionLabel className="mb-2">{t('detail.features')}</SectionLabel>
                      <div className="flex flex-wrap gap-1.5">
                        {unit.characteristics.map((c, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-600"
                          >
                            <span className="h-1 w-1 rounded-full bg-brand" />
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {unit.amenities.length > 0 && (
                    <div className="mb-5">
                      <SectionLabel className="mb-2">{t('detail.amenities')}</SectionLabel>
                      <div className="flex flex-col gap-1.5">
                        {unit.amenities.map((a, i) => (
                          <div key={i} className="flex items-center gap-2 text-body text-stone-600">
                            <Check className="h-3.5 w-3.5 text-brand" />
                            {a}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {unit.paymentMethod && (
                    <div className="rounded-lg bg-stone-50 p-3">
                      <p className="text-caption text-stone-400 mb-1">{t('detail.paymentMethod')}</p>
                      <p className="text-body font-medium text-stone-700">{unit.paymentMethod}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'tour' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                >
                  {unit.tour360Url ? (
                    <TourViewer tourUrl={unit.tour360Url} unitName={unit.name} />
                  ) : (
                    <div className="flex h-48 items-center justify-center rounded-xl bg-stone-50 text-center p-4">
                      <p className="text-body text-stone-400">
                        Tour 360 no disponible para esta unidad
                      </p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'plan' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                >
                  {unit.floorPlan ? (
                    <div className="space-y-3">
                      <img
                        src={unit.floorPlan}
                        alt={`Plano ${unit.name}`}
                        className="w-full rounded-xl"
                      />
                      {unit.floorPlanPdf && (
                        <a
                          href={unit.floorPlanPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-body font-medium text-stone-700 transition-colors hover:bg-stone-50"
                        >
                          <Download className="h-4 w-4" />
                          {t('detail.downloadPlan')}
                        </a>
                      )}
                    </div>
                  ) : unit.floorPlanPdf ? (
                    <a
                      href={unit.floorPlanPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-48 items-center justify-center rounded-xl bg-stone-50 text-center p-4 flex-col gap-2"
                    >
                      <FileText className="h-8 w-8 text-stone-300" />
                      <p className="text-body text-stone-400">{t('detail.downloadPlan')}</p>
                    </a>
                  ) : (
                    <div className="flex h-48 items-center justify-center rounded-xl bg-stone-50 text-center p-4">
                      <p className="text-body text-stone-400">Plano no disponible para esta unidad</p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            <div className="flex-shrink-0 border-t border-stone-100 p-4 space-y-2">
              <button
                onClick={() => setShowContactForm(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-body font-medium text-stone-700 transition-colors hover:bg-stone-50"
              >
                <MessageCircle className="h-4 w-4" />
                {t('detail.inquirePrice')}
              </button>
              <button
                onClick={handleWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-body font-medium text-white transition-colors hover:bg-brand-light"
              >
                <Calendar className="h-4 w-4" />
                {t('detail.bookVisit')}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <ContactModal
        unitId={showContactForm ? unit.id : null}
        onClose={() => setShowContactForm(false)}
      />
    </>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
