'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'
import { Maximize2, DoorOpen, MessageCircle, ChevronLeft, ChevronRight, Bed, Bath, Maximize } from 'lucide-react'
import { StatusBadge } from './primitives'

interface UnitHoverCardProps {
  unitId: string
  floorName: string
  position: { x: number; y: number }
  onSelect: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

const placeholderImages = [
  '/media/hero-image.png',
  '/media/floors/floor-as3.jpg',
  '/media/floors/floor-04.jpg',
]

export default function UnitHoverCard({
  unitId,
  floorName,
  position,
  onSelect,
  onMouseEnter,
  onMouseLeave,
}: UnitHoverCardProps) {
  const unit = useUnit(unitId)
  const config = useShowroomConfig()
  const { t } = useTranslation()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!unit) return null

  const images = unit.images && unit.images.length > 0 ? unit.images : placeholderImages
  const hasMultipleImages = images.length > 1

  const goToPrev = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    },
    [images.length],
  )

  const goToNext = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    },
    [images.length],
  )

  const isLeftSide = position.x > 50

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: isLeftSide ? 10 : -10 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: isLeftSide ? 10 : -10 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        'absolute w-64 rounded-xl bg-white shadow-2xl overflow-hidden',
        isLeftSide ? 'right-full mr-4' : 'left-full ml-4',
      )}
      style={{ top: '50%', transform: 'translateY(-50%)' }}
    >
      <div className="relative h-32 bg-stone-100">
        <img
          src={images[currentImageIndex]}
          alt={unit.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {hasMultipleImages && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition-colors hover:bg-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    'h-1 rounded-full transition-all',
                    i === currentImageIndex ? 'w-3 bg-white' : 'w-1 bg-white/50',
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-stone-900 tracking-tight">{unit.name}</h3>
          <StatusBadge status={unit.status} />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-stone-600">
            <Maximize className="h-3 w-3 text-stone-400" />
            <span className="text-caption font-medium">{unit.area} m2</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-600">
            <Bed className="h-3 w-3 text-stone-400" />
            <span className="text-caption font-medium">{unit.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-600">
            <Bath className="h-3 w-3 text-stone-400" />
            <span className="text-caption font-medium">{unit.bathrooms}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          {unit.status === 'available' && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                const phone = config.contact.whatsapp
                const msg = `Hola, estoy interesado en el departamento ${unit.name}. Quisiera consultar el precio.`
                window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank')
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white py-2 text-caption font-medium text-stone-600 transition-colors hover:bg-stone-50"
            >
              <MessageCircle className="h-3 w-3" />
              {t('hover.inquire')}
            </button>
          )}

          {unit.tour360Url && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                window.open(unit.tour360Url!, '_blank')
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-stone-100 py-2 text-caption font-medium text-stone-600 transition-colors hover:bg-stone-200"
            >
              <Maximize2 className="h-3 w-3" />
              {t('hover.tour360')}
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-stone-900 py-2 text-caption font-medium text-white transition-colors hover:bg-stone-800"
          >
            <DoorOpen className="h-3 w-3" />
            {t('enter')}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}
