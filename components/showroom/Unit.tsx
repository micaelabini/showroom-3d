'use client'

import { useCallback, useRef } from 'react'
import { Mesh } from 'three'
import { useShowroomStore } from '@/stores/showroom'
import type { UnitData } from '@/types/building'

interface UnitProps {
  unit: UnitData
  floorId: string
  position: [number, number, number]
  size: [number, number, number]
}

export default function Unit({ unit, floorId, position, size }: UnitProps) {
  const meshRef = useRef<Mesh>(null)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const selectUnit = useShowroomStore((s) => s.selectUnit)
  const isSelected = selectedUnit === unit.id

  const handleClick = useCallback(() => {
    if (isSelected) {
      selectFloor(floorId)
      selectUnit(null)
    } else {
      selectFloor(floorId)
      selectUnit(unit.id)
    }
  }, [isSelected, selectFloor, selectUnit, unit.id, floorId])

  const isAvailable = unit.status === 'available'
  const isReserved = unit.status === 'reserved'

  const color = isSelected
    ? '#3b82f6'
    : isAvailable
      ? '#94a3b8'
      : isReserved
        ? '#f59e0b'
        : '#64748b'

  const opacity = isSelected ? 0.95 : isAvailable ? 0.55 : 0.4
  const metalness = isSelected ? 0.7 : 0.4
  const roughness = isSelected ? 0.15 : 0.35
  const envIntensity = isSelected ? 2.0 : 1.0

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation()
        handleClick()
      }}
      onPointerEnter={(e) => {
        e.stopPropagation()
        document.body.style.cursor = 'pointer'
      }}
      onPointerLeave={() => {
        document.body.style.cursor = 'default'
      }}
    >
      <boxGeometry args={size} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={opacity}
        metalness={metalness}
        roughness={roughness}
        envMapIntensity={envIntensity}
        clearcoat={isSelected ? 0.6 : 0.25}
        clearcoatRoughness={0.2}
        reflectivity={isSelected ? 0.5 : 0.3}
      />
    </mesh>
  )
}
