'use client'

import { useCallback, useRef } from 'react'
import { Mesh } from 'three'
import { useShowroomStore } from '@/stores/showroom'
import { useShowroomConfig } from '@/lib/showroom-context'
import type { FloorData } from '@/types/building'
import Unit from './Unit'

interface FloorProps {
  floor: FloorData
  position: [number, number, number]
  isFirst: boolean
}

const FLOOR_HEIGHT = 0.15

function getUnitLayout(index: number, total: number, floorWidth: number, floorDepth: number) {
  const spacing = 0.15
  const cols = 3
  const row = Math.floor(index / cols)
  const col = index % cols
  const unitsInRow = Math.min(cols, total - row * cols)
  const unitWidth = (floorWidth - spacing * (unitsInRow + 1)) / unitsInRow
  const unitDepth = (floorDepth - spacing * (row + 2)) / (row + 1)
  const x = -floorWidth / 2 + spacing + unitWidth * col + spacing * col + unitWidth / 2
  const z = floorDepth / 2 - spacing - unitDepth / 2

  return { x, z, unitWidth, unitDepth }
}

export default function Floor({ floor, position, isFirst }: FloorProps) {
  const slabRef = useRef<Mesh>(null)
  const selectedFloor = useShowroomStore((s) => s.selectedFloor)
  const selectFloor = useShowroomStore((s) => s.selectFloor)
  const config = useShowroomConfig()
  const { floorWidth, floorDepth } = config.geometry
  const isSelected = selectedFloor === floor.id
  const isDimmed = !isFirst && selectedFloor !== null && !isSelected

  const handleClick = useCallback(() => {
    selectFloor(isSelected ? null : floor.id)
  }, [isSelected, selectFloor, floor.id])

  if (isFirst) {
    return (
      <mesh ref={slabRef} position={position}>
        <boxGeometry args={[floorWidth + 1, 0.15, floorDepth + 1]} />
        <meshPhysicalMaterial
          color="#63635e"
          roughness={0.85}
          metalness={0.1}
          envMapIntensity={0.4}
        />
      </mesh>
    )
  }

  const unitHeight = 0.6
  const totalUnits = floor.units.length
  const slabOpacity = isDimmed ? 0.02 : isSelected ? 0.4 : 0.12

  return (
    <group position={position}>
      <mesh
        ref={slabRef}
        onClick={handleClick}
        onPointerEnter={(e) => {
          e.stopPropagation()
          document.body.style.cursor = isDimmed ? 'default' : 'pointer'
        }}
        onPointerLeave={() => {
          document.body.style.cursor = 'default'
        }}
      >
        <boxGeometry args={[floorWidth, 0.15, floorDepth]} />
        <meshStandardMaterial
          color={isSelected ? '#e2e8f0' : '#57534e'}
          transparent
          opacity={slabOpacity}
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {floor.units.map((unit, idx) => {
        const layout = getUnitLayout(idx, totalUnits, floorWidth, floorDepth)
        return (
          <Unit
            key={unit.id}
            unit={unit}
            floorId={floor.id}
            position={[layout.x, unitHeight / 2, layout.z]}
            size={[layout.unitWidth, unitHeight, layout.unitDepth]}
          />
        )
      })}
    </group>
  )
}
