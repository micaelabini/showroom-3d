'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useShowroomData, useShowroomConfig } from '@/lib/showroom-context'
import { useShowroomStore } from '@/stores/showroom'
import { useTranslation } from '@/i18n'
import { cn } from '@/lib/utils'
import type { UnitData, UnitStatus } from '@/types/building'

const statusColors: Record<UnitStatus, string> = {
  available: 'bg-emerald-400',
  reserved: 'bg-amber-400',
  sold: 'bg-zinc-300',
}

function formatPrice(p: number, c: string, locale: string) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(p)
}

function UnitCard({ unit, onSelect }: { unit: UnitData; onSelect: () => void }) {
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const isSelected = selectedUnit === unit.id
  const { t } = useTranslation()
  const config = useShowroomConfig()

  const typeLabels: Record<string, string> = {
    studio: t('type.short.studio'),
    apartment: t('type.short.apartment'),
    penthouse: t('type.short.penthouse'),
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15 }}
      onClick={onSelect}
      className={cn(
        'w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200',
        isSelected
          ? 'border-zinc-900 bg-zinc-900 text-white shadow-md'
          : 'border-zinc-200/60 bg-white/70 text-zinc-600 hover:border-zinc-300 hover:bg-white hover:shadow-sm backdrop-blur-sm',
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={cn('h-2 w-2 rounded-full', statusColors[unit.status])} />
          <span className={cn('text-sm font-medium', isSelected ? 'text-white' : 'text-zinc-900')}>
            {unit.name}
          </span>
          <span className={cn('text-[10px] uppercase tracking-wider', isSelected ? 'text-zinc-400' : 'text-zinc-400')}>
            {typeLabels[unit.type]}
          </span>
        </div>
        <span className={cn('text-sm font-semibold', isSelected ? 'text-white' : 'text-zinc-900')}>
          {formatPrice(unit.price, unit.currency, config.locale)}
        </span>
      </div>
      <div className="mt-1 flex items-center gap-3 text-[11px]">
        <span className={isSelected ? 'text-zinc-400' : 'text-zinc-400'}>{unit.area} {t('spec.area')}</span>
        <span className={isSelected ? 'text-zinc-400' : 'text-zinc-400'}>
          {unit.bedrooms} {t('list.bedrooms')} | {unit.bathrooms} {t('spec.bathrooms')}
        </span>
        <span className={cn(
          'ml-auto text-[10px] font-medium',
          unit.status === 'available' && (isSelected ? 'text-emerald-300' : 'text-emerald-600'),
          unit.status === 'reserved' && (isSelected ? 'text-amber-300' : 'text-amber-600'),
          unit.status === 'sold' && (isSelected ? 'text-zinc-500' : 'text-zinc-400'),
        )}>
          {t(`status.${unit.status}` as 'status.available')}
        </span>
      </div>
    </motion.button>
  )
}

export default function UnitList() {
  const viewMode = useShowroomStore((s) => s.viewMode)
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectUnit = useShowroomStore((s) => s.selectUnit)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const buildingData = useShowroomData()
  const { t } = useTranslation()

  const [statusFilter, setStatusFilter] = useState<UnitStatus | 'all'>('all')
  const [bedFilter, setBedFilter] = useState<number | 'all'>('all')
  const [sortBy, setSortBy] = useState<'price' | 'area'>('price')

  const floor = useMemo(
    () => selectedFloor ? buildingData.floors.find((f) => f.id === selectedFloor) : null,
    [selectedFloor, buildingData],
  )

  const filtered = useMemo(() => {
    if (!floor) return []
    let list = [...floor.units]
    if (statusFilter !== 'all') list = list.filter((u) => u.status === statusFilter)
    if (bedFilter !== 'all') list = list.filter((u) => u.bedrooms === bedFilter)
    list.sort((a, b) => sortBy === 'price' ? a.price - b.price : a.area - b.area)
    return list
  }, [floor, statusFilter, bedFilter, sortBy])

  if (viewMode !== 'building' || !selectedFloor || !floor) return null

  const bedOptions = [...new Set(floor.units.map((u) => u.bedrooms))].sort()

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="fixed left-24 top-24 z-40 w-72 max-h-[calc(100vh-8rem)] flex flex-col pointer-events-none"
    >
      <div className="pointer-events-auto rounded-2xl border border-zinc-200/60 bg-white/80 p-4 shadow-lg backdrop-blur-xl overflow-hidden flex flex-col max-h-full">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">{floor.name}</h3>
            <p className="text-[11px] text-zinc-400">{floor.units.length} {t('list.units')}</p>
          </div>
          <button
            onClick={() => selectFloor(null)}
            className="text-[11px] text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            {t('list.close')}
          </button>
        </div>

        <div className="flex gap-1.5 mb-3 flex-wrap">
          {(['all', 'available', 'reserved', 'sold'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors',
                statusFilter === s
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200',
              )}
            >
              {s === 'all' ? t('list.all') : t(`status.${s}` as 'status.available')}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 mb-3 flex-wrap">
          <button
            onClick={() => setBedFilter('all')}
            className={cn(
              'rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors',
              bedFilter === 'all'
                ? 'bg-zinc-900 text-white'
                : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200',
            )}
          >
            {t('list.all')}
          </button>
          {bedOptions.map((b) => (
            <button
              key={b}
              onClick={() => setBedFilter(b)}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors',
                bedFilter === b
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200',
              )}
            >
              {b} {t('list.bedrooms')}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 mb-3">
          {(['price', 'area'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSortBy(s)}
              className={cn(
                'rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-colors',
                sortBy === s
                  ? 'bg-zinc-200 text-zinc-800'
                  : 'text-zinc-400 hover:text-zinc-600',
              )}
            >
              {s === 'price' ? t('list.sort.price') : t('list.sort.area')}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5 overflow-y-auto min-h-0 pr-1 -mr-1">
          <AnimatePresence mode="popLayout">
            {filtered.map((unit) => (
              <UnitCard
                key={unit.id}
                unit={unit}
                onSelect={() => {
                  selectFloor(floor.id)
                  selectUnit(unit.id)
                }}
              />
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <p className="text-center text-[11px] text-zinc-400 py-4">{t('list.noResults')}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
