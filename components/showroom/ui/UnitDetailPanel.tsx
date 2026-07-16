'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Calendar, Check, X, Download, FileText, Video } from 'lucide-react'
import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { cn } from '@/lib/utils'
import TourViewer from './TourViewer'
import ContactForm from './ContactForm'

interface UnitDetailPanelProps {
  unitId: string
  onClose: () => void
}

const statusColors: Record<string, string> = {
  available: 'bg-emerald-50 text-emerald-700',
  reserved: 'bg-amber-50 text-amber-700',
  sold: 'bg-zinc-100 text-zinc-500',
}

const statusLabels: Record<string, string> = {
  available: 'Disponible',
  reserved: 'Reservado',
  sold: 'Vendido',
}

type TabId = 'info' | 'tour' | 'plan'

function buildWhatsAppUrl(unitName: string, phone: string, floorLevel: number): string {
  const message = `Hola, estoy interesado en el departamento ${unitName} del piso ${floorLevel}. Quisiera agendar una visita.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export default function UnitDetailPanel({ unitId, onClose }: UnitDetailPanelProps) {
  const unit = useUnit(unitId)
  const config = useShowroomConfig()
  const [isVisible, setIsVisible] = useState(true)
  const [activeTab, setActiveTab] = useState<TabId>('info')
  const [showContactForm, setShowContactForm] = useState(false)
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const WHATSAPP_NUMBER = '3512531620'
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
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const statusLabel = statusLabels[unit.status] || unit.status

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.aside
            key={unit.id}
            initial={{ x: -360, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -360, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="fixed left-6 top-24 bottom-6 z-40 flex w-80 flex-col overflow-hidden rounded-2xl border border-zinc-200/60 bg-white shadow-2xl"
          >
            <div className="relative h-32 bg-gradient-to-br from-zinc-700 to-zinc-900 flex-shrink-0">
              <button
                onClick={onClose}
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-700 transition-colors hover:bg-white"
                aria-label="Cerrar panel"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <div className="flex h-full items-end p-4">
                <div>
                  <span className={cn('inline-block rounded-full px-2 py-0.5 text-[10px] font-medium mb-1.5', statusColors[unit.status])}>
                    {statusLabel}
                  </span>
                  <h3 className="text-2xl font-light text-white">{unit.name}</h3>
                </div>
              </div>
            </div>

            <div className="flex border-b border-zinc-200/60 bg-zinc-50/50 flex-shrink-0">
              {(['info', 'tour', 'plan'] as TabId[]).map((tabId) => (
                <button
                  key={tabId}
                  onClick={() => setActiveTab(tabId)}
                  className={cn(
                    'flex-1 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors',
                    activeTab === tabId
                      ? 'text-zinc-900 border-b-2 border-zinc-900'
                      : 'text-zinc-400 hover:text-zinc-600',
                  )}
                >
                  {tabId === 'info' && 'Info'}
                  {tabId === 'tour' && 'Tour 360'}
                  {tabId === 'plan' && 'Plano'}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'info' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <div className="mb-4 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.area}</p>
                      <p className="text-[10px] text-zinc-400">m2 total</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.coveredArea}</p>
                      <p className="text-[10px] text-zinc-400">m2 cubiertos</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.semiCoveredArea}</p>
                      <p className="text-[10px] text-zinc-400">m2 semicubiertos</p>
                    </div>
                  </div>

                  <div className="mb-4 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.bedrooms}</p>
                      <p className="text-[10px] text-zinc-400">Dorm.</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.bathrooms}</p>
                      <p className="text-[10px] text-zinc-400">Banos</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-2.5 text-center">
                      <p className="text-base font-semibold text-zinc-900">{unit.rooms}</p>
                      <p className="text-[10px] text-zinc-400">Ambientes</p>
                    </div>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-zinc-50 p-2.5">
                      <p className="text-[10px] text-zinc-400 mb-0.5">Orientacion</p>
                      <p className="text-xs font-medium text-zinc-700">{unit.orientation}</p>
                    </div>
                    <div className="rounded-xl bg-zinc-50 p-2.5">
                      <p className="text-[10px] text-zinc-400 mb-0.5">Vista</p>
                      <p className="text-xs font-medium text-zinc-700">{unit.view}</p>
                    </div>
                  </div>

                  {unit.description && (
                    <p className="mb-4 text-xs leading-relaxed text-zinc-500">{unit.description}</p>
                  )}

                  {unit.characteristics.length > 0 && (
                    <div className="mb-4">
                      <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-zinc-400">Caracteristicas</p>
                      <div className="flex flex-wrap gap-1.5">
                        {unit.characteristics.map((c, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/60 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-medium text-zinc-500">
                            <span className="h-1 w-1 rounded-full bg-zinc-300" />
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {unit.amenities.length > 0 && (
                    <div className="mb-4">
                      <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-zinc-400">Instalaciones</p>
                      <div className="flex flex-col gap-1.5">
                        {unit.amenities.map((a, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-zinc-600">
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            {a}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {unit.paymentMethod && (
                    <div className="mb-4 rounded-xl bg-zinc-50 p-3">
                      <p className="text-[10px] text-zinc-400 mb-1">Forma de pago</p>
                      <p className="text-xs font-medium text-zinc-700">{unit.paymentMethod}</p>
                    </div>
                  )}

                  {unit.price > 0 && (
                    <p className="text-lg font-semibold text-zinc-900">
                      {new Intl.NumberFormat(config.locale, { style: 'currency', currency: unit.currency, maximumFractionDigits: 0 }).format(unit.price)}
                    </p>
                  )}
                </motion.div>
              )}

              {activeTab === 'tour' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  {unit.tour360Url ? (
                    <TourViewer tourUrl={unit.tour360Url} unitName={unit.name} />
                  ) : (
                    <div className="flex h-48 items-center justify-center rounded-xl bg-zinc-50 text-center p-4">
                      <p className="text-xs text-zinc-400">Tour 360 no disponible para esta unidad</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'plan' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  {unit.floorPlan ? (
                    <div className="space-y-3">
                      <img src={unit.floorPlan} alt={`Plano ${unit.name}`} className="w-full rounded-xl" />
                      {unit.floorPlanPdf && (
                        <a
                          href={unit.floorPlanPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Descargar plano PDF
                        </a>
                      )}
                    </div>
                  ) : unit.floorPlanPdf ? (
                    <a
                      href={unit.floorPlanPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-48 items-center justify-center rounded-xl bg-zinc-50 text-center p-4 flex-col gap-2"
                    >
                      <FileText className="h-8 w-8 text-zinc-300" />
                      <p className="text-xs text-zinc-400">Descargar plano PDF</p>
                    </a>
                  ) : (
                    <div className="flex h-48 items-center justify-center rounded-xl bg-zinc-50 text-center p-4">
                      <p className="text-xs text-zinc-400">Plano no disponible para esta unidad</p>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            <div className="flex-shrink-0 border-t border-zinc-200/60 p-4 space-y-2">
              <button
                onClick={() => setShowContactForm(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                <MessageCircle className="h-4 w-4" />
                Consultar Precio
              </button>
              <button
                onClick={handleWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
              >
                <Calendar className="h-4 w-4" />
                Agendar Cita
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <ContactForm
        isOpen={showContactForm}
        unitName={unit.name}
        onClose={() => setShowContactForm(false)}
      />
    </>
  )
}
