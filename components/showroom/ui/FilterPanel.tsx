'use client'

import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, Home, Building2, Search } from 'lucide-react'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomData } from '@/lib/showroom-context'
import { cn } from '@/lib/utils'
import type { UnitFilters, FilterScope, UnitType, UnitStatus } from '@/types/building'

const bedroomsOptions = [0, 1, 2, 3, 4]
const orientationsOptions = ['Norte', 'Sur', 'Este', 'Oeste', 'Noreste', 'Noroeste', 'Suroeste']
const typesOptions: { value: UnitType; label: string }[] = [
  { value: 'studio', label: 'Studio' },
  { value: 'apartment', label: 'Departamento' },
  { value: 'penthouse', label: 'Penthouse' },
]
const statusesOptions: { value: UnitStatus; label: string }[] = [
  { value: 'available', label: 'Disponible' },
  { value: 'reserved', label: 'Reservado' },
  { value: 'sold', label: 'Vendido' },
]

interface FilterPanelProps {
  onApply: (scope: FilterScope) => void
}

export default function FilterPanel({ onApply }: FilterPanelProps) {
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

  const toggleBedroom = useCallback((value: number) => {
    const current = pendingFilters.bedrooms
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setPendingFilters({ bedrooms: next })
  }, [pendingFilters.bedrooms, setPendingFilters])

  const toggleOrientation = useCallback((value: string) => {
    const current = pendingFilters.orientations
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setPendingFilters({ orientations: next })
  }, [pendingFilters.orientations, setPendingFilters])

  const toggleType = useCallback((value: UnitType) => {
    const current = pendingFilters.types
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setPendingFilters({ types: next })
  }, [pendingFilters.types, setPendingFilters])

  const toggleStatus = useCallback((value: UnitStatus) => {
    const current = pendingFilters.statuses
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    setPendingFilters({ statuses: next })
  }, [pendingFilters.statuses, setPendingFilters])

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
            ? 'border-zinc-900 bg-zinc-900 text-white'
            : 'border-zinc-200/60 bg-white/85 text-zinc-700 backdrop-blur-xl hover:bg-white'
        )}
      >
        <Filter className="h-3.5 w-3.5" />
        Filtros
        {hasActiveFilters && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] text-zinc-900">
            {filters.bedrooms.length + filters.orientations.length + filters.types.length + filters.statuses.length}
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
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              key="panel"
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed left-0 top-0 bottom-0 z-50 flex w-full flex-col overflow-hidden border-r border-zinc-200/60 bg-white/95 shadow-2xl backdrop-blur-xl sm:w-80"
            >
              <div className="flex items-center justify-between border-b border-zinc-200/60 p-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-zinc-500" />
                  <span className="text-sm font-medium text-zinc-900">Filtros de busqueda</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Alcance del filtro</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setFilterScope('floor')}
                      className={cn(
                        'flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all',
                        filterScope === 'floor'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      )}
                    >
                      <Home className="h-3.5 w-3.5" />
                      Piso actual
                    </button>
                    <button
                      onClick={() => setFilterScope('building')}
                      className={cn(
                        'flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all',
                        filterScope === 'building'
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      )}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      Todo el edificio
                    </button>
                  </div>
                  {currentFloor && filterScope === 'floor' && (
                    <p className="text-[10px] text-zinc-400">
                      Filtrando en: {currentFloor.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Dormitorios</p>
                  <div className="flex flex-wrap gap-1.5">
                    {bedroomsOptions.map((num) => (
                      <button
                        key={num}
                        onClick={() => toggleBedroom(num)}
                        className={cn(
                          'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                          pendingFilters.bedrooms.includes(num)
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                        )}
                      >
                        {num === 0 ? 'Studio' : `${num}${num === 1 ? '' : ''}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Superficie (m2)</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={pendingFilters.minArea || ''}
                      onChange={(e) => setPendingFilters({ minArea: Number(e.target.value) || 0 })}
                      placeholder="Min"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 outline-none focus:border-zinc-400"
                    />
                    <span className="text-zinc-300">-</span>
                    <input
                      type="number"
                      value={pendingFilters.maxArea === 1000 ? '' : pendingFilters.maxArea}
                      onChange={(e) => setPendingFilters({ maxArea: Number(e.target.value) || 1000 })}
                      placeholder="Max"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 outline-none focus:border-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Orientacion</p>
                  <div className="flex flex-wrap gap-1.5">
                    {orientationsOptions.map((ori) => (
                      <button
                        key={ori}
                        onClick={() => toggleOrientation(ori)}
                        className={cn(
                          'rounded-lg border px-2.5 py-1.5 text-[10px] font-medium transition-all',
                          pendingFilters.orientations.includes(ori)
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                        )}
                      >
                        {ori}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Precio (USD)</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={pendingFilters.priceRange[0] || ''}
                      onChange={(e) => setPendingFilters({ priceRange: [Number(e.target.value) || 0, pendingFilters.priceRange[1]] })}
                      placeholder="Min"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 outline-none focus:border-zinc-400"
                    />
                    <span className="text-zinc-300">-</span>
                    <input
                      type="number"
                      value={pendingFilters.priceRange[1] === 10000000 ? '' : pendingFilters.priceRange[1]}
                      onChange={(e) => setPendingFilters({ priceRange: [pendingFilters.priceRange[0], Number(e.target.value) || 10000000] })}
                      placeholder="Max"
                      className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 outline-none focus:border-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Tipo de unidad</p>
                  <div className="flex flex-wrap gap-1.5">
                    {typesOptions.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => toggleType(value)}
                        className={cn(
                          'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                          pendingFilters.types.includes(value)
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">Estado</p>
                  <div className="flex flex-wrap gap-1.5">
                    {statusesOptions.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => toggleStatus(value)}
                        className={cn(
                          'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                          pendingFilters.statuses.includes(value)
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-zinc-200/60 p-4 space-y-2">
                <button
                  onClick={handleApply}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <Search className="h-3.5 w-3.5" />
                  Buscar
                </button>
                <button
                  onClick={handleReset}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  Limpiar filtros
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
