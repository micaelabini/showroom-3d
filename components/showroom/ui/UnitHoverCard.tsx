'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useUnit, useShowroomConfig } from '@/lib/showroom-context'
import { cn } from '@/lib/utils'
import { Maximize2, DoorOpen, MessageCircle, Share2, ChevronLeft, ChevronRight, Bed, Bath, Maximize } from 'lucide-react'

interface UnitHoverCardProps {
  unitId: string
  floorName: string
  position: { x: number; y: number }
  onSelect: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

const statusColors: Record<string, string> = {
  available: 'bg-emerald-500',
  reserved: 'bg-amber-500',
  sold: 'bg-zinc-400',
}

const statusBg: Record<string, string> = {
  available: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  reserved: 'bg-amber-50 text-amber-700 border-amber-200',
  sold: 'bg-zinc-100 text-zinc-500 border-zinc-200',
}

const statusLabels: Record<string, string> = {
  available: 'Disponible',
  reserved: 'Reservado',
  sold: 'Vendido',
}

const placeholderImages = [
  '/media/hero-image.png',
  '/media/floors/floor-as3.jpg',
  '/media/floors/floor-04.jpg',
]

export default function UnitHoverCard({ unitId, floorName, position, onSelect, onMouseEnter, onMouseLeave }: UnitHoverCardProps) {
  const unit = useUnit(unitId)
  const config = useShowroomConfig()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!unit) return null

  const images = unit.images && unit.images.length > 0 ? unit.images : placeholderImages
  const hasMultipleImages = images.length > 1

  const goToPrev = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }, [images.length])

  const goToNext = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }, [images.length])

  const handleShare = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    const url = window.location.href
    if (navigator.share) {
      navigator.share({ title: `Departamento ${unit!.name}`, url })
    } else {
      navigator.clipboard.writeText(url)
    }
  }, [unit])

  const isLeftSide = position.x > 50

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: isLeftSide ? 10 : -10 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: isLeftSide ? 10 : -10 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        'absolute w-64 rounded-2xl border border-zinc-200/60 bg-white shadow-2xl overflow-hidden',
        isLeftSide ? 'right-full mr-4' : 'left-full ml-4',
      )}
      style={{ top: '50%', transform: 'translateY(-50%)' }}
    >
      <div className="relative h-32 bg-gradient-to-br from-zinc-200 to-zinc-300">
        <img
          src={images[currentImageIndex]}
          alt={unit.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {hasMultipleImages && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-white/80 text-zinc-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-white/80 text-zinc-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
            >
              <ChevronRight className="h-3 w-3" />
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

        <button
          onClick={handleShare}
          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-zinc-600 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-900"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-zinc-900 tracking-tight">{unit.name}</h3>
          <span className={cn(
            'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold',
            statusBg[unit.status],
          )}>
            <span className={cn('h-1.5 w-1.5 rounded-full', statusColors[unit.status])} />
            {statusLabels[unit.status]}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-zinc-600">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-100">
              <Maximize className="h-3 w-3 text-zinc-500" />
            </div>
            <span className="text-xs font-medium">{unit.area} m2</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-600">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-100">
              <Bed className="h-3 w-3 text-zinc-500" />
            </div>
            <span className="text-xs font-medium">{unit.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-600">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-100">
              <Bath className="h-3 w-3 text-zinc-500" />
            </div>
            <span className="text-xs font-medium">{unit.bathrooms}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (unit.tour360Url) window.open(unit.tour360Url, '_blank')
            }}
            disabled={!unit.tour360Url}
            className={cn(
              'flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-medium transition-colors',
              unit.tour360Url
                ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                : 'bg-zinc-50 text-zinc-300 cursor-not-allowed',
            )}
          >
            <Maximize2 className="h-3 w-3" />
            Tour 360
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 py-2 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <DoorOpen className="h-3 w-3" />
            Ingresar
          </button>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            const phone = '3512531620'
            const msg = `Hola, estoy interesado en el departamento ${unit.name}. Quisiera consultar el precio.`
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank')
          }}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-[11px] font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
        >
          <MessageCircle className="h-3 w-3" />
          Consultar precio
        </button>
      </div>
    </motion.div>
  )
}
