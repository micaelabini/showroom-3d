'use client'

import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import FloorRenderer from './FloorRenderer'
import FloorPlanSVG from './FloorPlanSVG'
import RightFloorMenu from './RightFloorMenu'
import UnitDetailPanel from './ui/UnitDetailPanel'
import FilterPanel from './ui/FilterPanel'
import BackButton from './BackButton'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomData } from '@/lib/showroom-context'
import type { FilterScope } from '@/types/building'

export default function BuildingView() {
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const selectUnit = useShowroomStore((s) => s.selectUnit)
  const buildingData = useShowroomData()
  const goBack = useShowroomStore((s) => s.goBack)
  const auroraVideo = useShowroomStore((s) => s.auroraVideo)
  const filteredUnitIds = useShowroomStore((s) => s.filteredUnitIds)
  const filterScope = useShowroomStore((s) => s.filterScope)
  const pendingFilters = useShowroomStore((s) => s.pendingFilters)
  const applyFilters = useShowroomStore((s) => s.applyFilters)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [auroraVideoEnded, setAuroraVideoEnded] = useState(false)

  useEffect(() => {
    if (auroraVideoEnded) {
      const pisoTecho = buildingData.floors.find((f) => f.id === 'floor-05')
      if (pisoTecho) selectFloor(pisoTecho.id)
    }
  }, [auroraVideoEnded, buildingData, selectFloor])

  const allUnits = useMemo(() => {
    return buildingData.floors.flatMap((f) => f.units)
  }, [buildingData])

  const currentFloor = useMemo(() => {
    return buildingData.floors.find((f) => f.id === selectedFloor)
  }, [buildingData.floors, selectedFloor])

  const handleFilterApply = useCallback((scope: FilterScope) => {
    const unitsToFilter = scope === 'building'
      ? allUnits
      : currentFloor?.units || []

    const filtered = unitsToFilter.filter((unit) => {
      if (pendingFilters.bedrooms.length > 0 && !pendingFilters.bedrooms.includes(unit.bedrooms)) return false
      if (unit.area < pendingFilters.minArea || unit.area > pendingFilters.maxArea) return false
      if (pendingFilters.orientations.length > 0 && !pendingFilters.orientations.includes(unit.orientation)) return false
      if (unit.price < pendingFilters.priceRange[0] || unit.price > pendingFilters.priceRange[1]) return false
      if (pendingFilters.types.length > 0 && !pendingFilters.types.includes(unit.type)) return false
      if (pendingFilters.statuses.length > 0 && !pendingFilters.statuses.includes(unit.status)) return false
      return true
    })

    applyFilters(filtered.map((u) => u.id))
  }, [allUnits, currentFloor, pendingFilters, applyFilters])

  const handleUnitSelect = useCallback((unitId: string) => {
    selectUnit(unitId)
  }, [selectUnit])

  useEffect(() => {
    if (videoRef.current && auroraVideo) {
      videoRef.current.src = auroraVideo
      videoRef.current.load()
      videoRef.current.play().catch(() => {})
    }
  }, [auroraVideo])

  const handleAuroraVideoEnd = useCallback(() => {
    setAuroraVideoEnded(true)
  }, [])

  const displayUnit = useMemo(() => {
    if (selectedUnit) {
      return allUnits.find((u) => u.id === selectedUnit) || null
    }
    return null
  }, [selectedUnit, allUnits])

  return (
    <div className="fixed inset-0 z-30 overflow-hidden bg-zinc-50">
      <BackButton onClick={() => goBack()} />

      {auroraVideo && !auroraVideoEnded && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          onEnded={handleAuroraVideoEnd}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {auroraVideoEnded && (
        <>
          <FloorRenderer floorId={selectedFloor} />
          <div className="absolute inset-0 z-10">
            <FloorPlanSVG floorId={selectedFloor} onUnitSelect={handleUnitSelect} />
          </div>
          <RightFloorMenu />
          <FilterPanel onApply={handleFilterApply} />
        </>
      )}

      {auroraVideoEnded && displayUnit && (
        <UnitDetailPanel
          unitId={displayUnit.id}
          onClose={() => selectUnit(null)}
        />
      )}
    </div>
  )
}
