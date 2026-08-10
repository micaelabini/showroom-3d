'use client'

import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, Home, Building2, Search } from 'lucide-react'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomData } from '@/lib/showroom-context'
import { useTranslation } from '@/i18n'
import { cn } from '@/lib/utils'
import type { UnitFilters, FilterScope, UnitType, UnitStatus } from '@/types/building'

const bedroomsOptions = [0, 1, 2, 3, 4]
const orientationsOptions = ['Norte', 'Sur', 'Este', 'Oeste', 'Noreste', 'Noroeste', 'Suroeste']
const typesOptions: { value: UnitType; labelKey: string }[] = [
  { value: 'studio', labelKey: 'type.studio' },
  { value: 'apartment', labelKey: 'type.apartment' },
  { value: 'penthouse', labelKey: 'type.penthouse' },
]
const statusesOptions: { value: UnitStatus; labelKey: string }[] = [
  { value: 'available', labelKey: 'status.available' },
  { value: 'reserved', labelKey: 'status.reserved' },
  { value: 'sold', labelKey: 'status.sold' },
]

interface FilterPanelProps {
  onApply: (scope: FilterScope) => void
}

export default function FilterPanel({ onApply }: FilterPanelProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const pendingFilters = useShowroomStore((s) => s.pendingFilters)
  const filters = useShowroomStore((s) => s.filters)
  const filterScope = useShowroomStore((s) => s.filterScope)
  const filtersApplied = useShowroomStore((s) => s.filtersApplied)
  const setPendingFilters = useShowroomStore((s) => s.setPendingFilters)
  const setFilterScope = useShowroomStore((s) => s.setFilterScope)
  const resetFilters = useShowroomStore((s) => s.resetFilters)
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const buildingData = useShowroomData()

  const hasActiveFilters = useMemo(() => {
    return (
      filters.bedrooms.length > 0 ||
      filters.orientations.length > 0 ||
      filters.types.length > 0 ||
      filters.statuses.length > 0 ||
      filters.minArea > 0 ||
      filters.maxArea < 10000 ||
      filters.priceRange[0] > 0 ||
      filters.priceRange[1] < 10000000
    )
  }, [filters])

  const toggleBedroom = useCallback(
    (value: number) => {
      const current = pendingFilters.bedrooms
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      setPendingFilters({ bedrooms: next })
    },
    [pendingFilters.bedrooms, setPendingFilters],
  )

  const toggleOrientation = useCallback(
    (value: string) => {
      const current = pendingFilters.orientations
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      setPendingFilters({ orientations: next })
    },
    [pendingFilters.orientations, setPendingFilters],
  )

  const toggleType = useCallback(
    (value: UnitType) => {
      const current = pendingFilters.types
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      setPendingFilters({ types: next })
    },
    [pendingFilters.types, setPendingFilters],
  )

  const toggleStatus = useCallback(
    (value: UnitStatus) => {
      const current = pendingFilters.statuses
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      setPendingFilters({ statuses: next })
    },
    [pendingFilters.statuses, setPendingFilters],
  )

  const currentFloor = useMemo(() => {
    return buildingData.floors.find((f) => f.id === selectedFloor)
  }, [buildingData.floors, selectedFloor])

  const handleApply = () => {
    onApply(filterScope)
    setIsOpen(false)
  }

  const handleReset = () => {
    resetFilters()
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed left-4 top-20 z-40 flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all sm:left-6',
          hasActiveFilters
            ? 'bg-stone-900 text-white'
            : 'border-stone-200 bg-white text-stone-700  hover:bg-white',
        )}
      >
        <Filter className="h-3.5 w-3.5" />
        {t('filter.title')}
        {hasActiveFilters && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] text-stone-900">
            {filters.bedrooms.length +
              filters.orientations.length +
              filters.types.length +
              filters.statuses.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 "
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              key="panel"
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed left-0 top-0 bottom-0 z-50 flex w-full flex-col overflow-hidden border-r border-stone-200 bg-white shadow-2xl  sm:w-80"
            >
              <div className="flex items-center justify-between border-b border-stone-200 p-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-stone-500" />
                  <span className="text-sm font-medium text-stone-900">
                    {t('filter.subtitle')}
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    Alcance del filtro
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFilterScope('floor')}
                      className={cn(
                        'flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all',
                        filterScope === 'floor'
                          ? 'bg-stone-900 text-white'
                          : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                      )}
                    >
                      <Home className="h-3.5 w-3.5" />
                      {t('filter.currentFloor')}
                    </button>
                    <button
                      onClick={() => setFilterScope('building')}
                      className={cn(
                        'flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all',
                        filterScope === 'building'
                          ? 'bg-stone-900 text-white'
                          : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                      )}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      {t('filter.allBuilding')}
                    </button>
                  </div>
                  {currentFloor && filterScope === 'floor' && (
                    <p className="text-[10px] text-stone-400">Filtrando en: {currentFloor.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('spec.bedrooms')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {bedroomsOptions.map((num) => (
                      <button
                        key={num}
                        onClick={() => toggleBedroom(num)}
                        className={cn(
                          'rounded-lg px-3 py-1.5 text-caption font-medium transition-all',
                          pendingFilters.bedrooms.includes(num)
                            ? 'bg-stone-900 text-white'
                            : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                        )}
                      >
                        {num === 0 ? 'Studio' : `${num}${num === 1 ? '' : ''}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('spec.area')} (m2)
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={pendingFilters.minArea || ''}
                      onChange={(e) => setPendingFilters({ minArea: Number(e.target.value) || 0 })}
                      placeholder={t('filter.min')}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-stone-700 outline-none focus:border-zinc-400"
                    />
                    <span className="text-zinc-300">-</span>
                    <input
                      type="number"
                      value={pendingFilters.maxArea === 1000 ? '' : pendingFilters.maxArea}
                      onChange={(e) =>
                        setPendingFilters({ maxArea: Number(e.target.value) || 1000 })
                      }
                      placeholder={t('filter.max')}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-stone-700 outline-none focus:border-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('filter.orientation')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {orientationsOptions.map((ori) => (
                      <button
                        key={ori}
                        onClick={() => toggleOrientation(ori)}
                        className={cn(
                          'rounded-lg px-2.5 py-1.5 text-caption font-medium transition-all',
                          pendingFilters.orientations.includes(ori)
                            ? 'bg-stone-900 text-white'
                            : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                        )}
                      >
                        {ori}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('filter.price')}
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={pendingFilters.priceRange[0] || ''}
                      onChange={(e) =>
                        setPendingFilters({
                          priceRange: [Number(e.target.value) || 0, pendingFilters.priceRange[1]],
                        })
                      }
                      placeholder={t('filter.min')}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-stone-700 outline-none focus:border-zinc-400"
                    />
                    <span className="text-zinc-300">-</span>
                    <input
                      type="number"
                      value={
                        pendingFilters.priceRange[1] === 10000000
                          ? ''
                          : pendingFilters.priceRange[1]
                      }
                      onChange={(e) =>
                        setPendingFilters({
                          priceRange: [
                            pendingFilters.priceRange[0],
                            Number(e.target.value) || 10000000,
                          ],
                        })
                      }
                      placeholder={t('filter.max')}
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-stone-700 outline-none focus:border-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('filter.unitType')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {typesOptions.map(({ value, labelKey }) => (
                      <button
                        key={value}
                        onClick={() => toggleType(value)}
                        className={cn(
                          'rounded-lg px-3 py-1.5 text-caption font-medium transition-all',
                          pendingFilters.types.includes(value)
                            ? 'bg-stone-900 text-white'
                            : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                        )}
                      >
                        {t(labelKey as 'type.studio')}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-stone-400">
                    {t('filter.status')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {statusesOptions.map(({ value, labelKey }) => (
                      <button
                        key={value}
                        onClick={() => toggleStatus(value)}
                        className={cn(
                          'rounded-lg px-3 py-1.5 text-caption font-medium transition-all',
                          pendingFilters.statuses.includes(value)
                            ? 'bg-stone-900 text-white'
                            : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300',
                        )}
                      >
                        {t(labelKey as 'status.available')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-stone-200 p-4 space-y-2">
                <button
                  onClick={handleApply}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-body font-medium text-white transition-colors hover:bg-brand-light"
                >
                  <Search className="h-3.5 w-3.5" />
                  {t('filter.apply')}
                </button>
                <button
                  onClick={handleReset}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-stone-700 transition-colors hover:bg-zinc-50"
                >
                  {t('filter.clear')}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

