'use client'

import { useMemo } from 'react'
import { useShowroomData, useShowroomConfig } from '@/lib/showroom-context'
import Floor from './Floor'

export default function Building() {
  const buildingData = useShowroomData()
  const config = useShowroomConfig()
  const floors = useMemo(() => buildingData.floors, [buildingData])
  const { baseY, floorHeight } = config.geometry

  return (
    <group>
      {floors.map((floor, index) => {
        const y = baseY + index * floorHeight
        return (
          <Floor
            key={floor.id}
            floor={floor}
            position={[0, y, 0]}
            isFirst={index === 0}
          />
        )
      })}
    </group>
  )
}
