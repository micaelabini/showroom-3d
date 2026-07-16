'use client'

import { useMemo } from 'react'
import { ArrowLeft, Map, Orbit, Home, DoorOpen, Bath, CookingPot, CornerDownRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useShowroomStore } from '@/stores/showroom'
import { useUnit } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'
import { generateUnitLayout } from '@/lib/layout'
import { cn } from '@/lib/utils'

const roomIcons: Record<string, typeof Home> = {
  living: Home,
  bedroom: DoorOpen,
  bathroom: Bath,
  kitchen: CookingPot,
  hallway: CornerDownRight,
}

export default function InteriorUI() {
  const viewMode = useShowroomStore((s) => s.viewMode)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const selectedRoom = useShowroomStore((s) => s.selectedRoom)
  const setViewMode = useShowroomStore((s) => s.setViewMode)
  const setInteriorView = useShowroomStore((s) => s.setInteriorView)
  const setSelectedRoom = useShowroomStore((s) => s.setSelectedRoom)
  const { t } = useTranslation()

  const unit = useUnit(selectedUnit)

  const rooms = useMemo(
    () => (unit ? generateUnitLayout(unit.bedrooms, unit.bathrooms) : []),
    [unit],
  )

  if (viewMode !== 'interior') return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 pointer-events-none"
    >
      <div className="absolute left-8 top-24 z-50 pointer-events-auto">
        <button
          onClick={() => setViewMode('building')}
          className="flex items-center gap-2 rounded-xl border border-zinc-200/60 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur-xl transition-colors hover:bg-white hover:text-zinc-900"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('back')}
        </button>
      </div>

      {interiorView === 'tour360' && rooms.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute left-8 top-40 z-50 pointer-events-auto flex flex-col gap-1.5"
        >
          <button
            onClick={() => setSelectedRoom(null)}
            className={cn(
              'flex items-center gap-2.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200',
              !selectedRoom
                ? 'border-zinc-900 bg-zinc-900 text-white shadow-md'
                : 'border-zinc-200/60 bg-white/70 text-zinc-600 hover:bg-white hover:shadow-sm backdrop-blur-sm',
            )}
          >
            <Orbit className="h-3.5 w-3.5" />
            {t('interior.generalView')}
          </button>
          {rooms.map((room) => {
            const Icon = roomIcons[room.type] ?? Home
            const isActive = selectedRoom === room.id
            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoom(isActive ? null : room.id)}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-md'
                    : 'border-zinc-200/60 bg-white/70 text-zinc-600 hover:bg-white hover:shadow-sm backdrop-blur-sm',
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {room.name}
              </button>
            )
          })}
        </motion.div>
      )}

      <div className="absolute right-8 top-1/2 z-50 -translate-y-1/2 flex flex-col gap-2 pointer-events-auto">
        <button
          onClick={() => setInteriorView('plan')}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-medium transition-all duration-300',
            interiorView === 'plan'
              ? 'border-zinc-900 bg-zinc-900 text-white'
              : 'border-zinc-200 bg-white/80 text-zinc-600 hover:border-zinc-400 backdrop-blur-sm',
          )}
          title={t('action.plan')}
        >
          <Map className="h-4 w-4" />
        </button>
        <button
          onClick={() => setInteriorView('tour360')}
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-medium transition-all duration-300',
            interiorView === 'tour360'
              ? 'border-zinc-900 bg-zinc-900 text-white'
              : 'border-zinc-200 bg-white/80 text-zinc-600 hover:border-zinc-400 backdrop-blur-sm',
          )}
          title={t('action.tour')}
        >
          <Orbit className="h-4 w-4" />
        </button>
      </div>

      {unit && (
        <div className="absolute bottom-8 left-1/2 z-50 -translate-x-1/2 pointer-events-auto">
          <div className="rounded-2xl border border-zinc-200/60 bg-white/80 px-6 py-3 shadow-lg backdrop-blur-xl">
            <p className="text-center text-sm text-zinc-500">
              <span className="font-medium text-zinc-900">{unit.name}</span>
              {' — '}
              {interiorView === 'plan' ? t('interior.scrollZoom') : t('interior.dragLook')}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  )
}
