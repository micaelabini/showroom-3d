'use client'

import { useMemo, useCallback } from 'react'
import { Text, Line } from '@react-three/drei'
import { useShowroomStore } from '@/stores/showroom'
import { useUnit } from '@/lib/showroom-context'
import { generateUnitLayout } from '@/lib/layout'

const WALL_THICKNESS = 0.04
const UNIT_W = 5.2
const UNIT_D = 4.7
const HALF_W = UNIT_W / 2
const HALF_D = UNIT_D / 2

const roomColors: Record<string, string> = {
  living: '#f5ede4',
  bedroom: '#e8edf5',
  bathroom: '#e4f0ec',
  kitchen: '#ede8e0',
  hallway: '#f0eeeb',
}

const outerWallConfigs = [
  { x: 0, z: -HALF_D, w: UNIT_W + WALL_THICKNESS, d: WALL_THICKNESS },
  { x: 0, z: HALF_D, w: UNIT_W + WALL_THICKNESS, d: WALL_THICKNESS },
  { x: -HALF_W, z: 0, w: WALL_THICKNESS, d: UNIT_D + WALL_THICKNESS },
  { x: HALF_W, z: 0, w: WALL_THICKNESS, d: UNIT_D + WALL_THICKNESS },
]

function RoomWalls({
  room,
  height,
  opacity,
}: {
  room: { x: number; z: number; width: number; depth: number }
  height: number
  opacity: number
}) {
  const walls = [
    { x: room.x, z: room.z - room.depth / 2, w: WALL_THICKNESS, d: room.depth },
    { x: room.x + room.width, z: room.z - room.depth / 2, w: WALL_THICKNESS, d: room.depth },
    { x: room.x + room.width / 2, z: room.z, w: room.width + WALL_THICKNESS, d: WALL_THICKNESS },
    {
      x: room.x + room.width / 2,
      z: room.z - room.depth,
      w: room.width + WALL_THICKNESS,
      d: WALL_THICKNESS,
    },
  ]

  return (
    <>
      {walls.map((wall, i) => (
        <mesh key={i} position={[wall.x, height / 2, wall.z]}>
          <boxGeometry args={[wall.w, height, wall.d]} />
          <meshStandardMaterial
            color="#a8a29e"
            roughness={0.9}
            metalness={0}
            transparent
            opacity={opacity}
          />
        </mesh>
      ))}
    </>
  )
}

export default function UnitInterior() {
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const selectedRoom = useShowroomStore((s) => s.selectedRoom)
  const setSelectedRoom = useShowroomStore((s) => s.setSelectedRoom)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const isTour = interiorView === 'tour360'

  const unit = useUnit(selectedUnit)

  const rooms = useMemo(
    () => (unit ? generateUnitLayout(unit.bedrooms, unit.bathrooms) : []),
    [unit],
  )

  if (!unit || rooms.length === 0) return null

  const wallH = isTour ? 0.7 : 0.35
  const wallOpacity = isTour ? 0.85 : 0.5

  return (
    <group>
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[UNIT_W, UNIT_D]} />
        <meshStandardMaterial color="#e8e5e0" roughness={0.95} metalness={0} />
      </mesh>

      {rooms.map((room) => (
        <mesh
          key={room.id}
          position={[room.x + room.width / 2, 0, room.z - room.depth / 2]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[room.width - 0.04, room.depth - 0.04]} />
          <meshStandardMaterial
            color={roomColors[room.type] ?? '#f0eeeb'}
            roughness={0.9}
            metalness={0}
          />
        </mesh>
      ))}

      {isTour &&
        outerWallConfigs.map((w, i) => (
          <mesh key={`outer-${i}`} position={[w.x, wallH / 2, w.z]}>
            <boxGeometry args={[w.w, wallH, w.d]} />
            <meshStandardMaterial color="#78716c" roughness={0.9} metalness={0} />
          </mesh>
        ))}

      {rooms.map((room) => (
        <RoomWalls key={room.id} room={room} height={wallH} opacity={wallOpacity} />
      ))}

      {isTour && (
        <mesh position={[0, wallH, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[UNIT_W, UNIT_D]} />
          <meshStandardMaterial
            color="#f0efec"
            roughness={0.95}
            metalness={0}
            transparent
            opacity={0.15}
          />
        </mesh>
      )}

      {isTour &&
        rooms.map((room) => {
          const cx = room.x + room.width / 2
          const cz = room.z - room.depth / 2
          const isActive = selectedRoom === room.id
          return (
            <mesh
              key={`hotspot-${room.id}`}
              position={[cx, 0.01, cz]}
              rotation={[-Math.PI / 2, 0, 0]}
              onClick={(e) => {
                e.stopPropagation()
                setSelectedRoom(isActive ? null : room.id)
              }}
              onPointerEnter={(e) => {
                e.stopPropagation()
                document.body.style.cursor = 'pointer'
              }}
              onPointerLeave={() => {
                document.body.style.cursor = 'default'
              }}
            >
              <ringGeometry args={[0.12, 0.2, 32]} />
              <meshBasicMaterial
                color={isActive ? '#3b82f6' : '#ffffff'}
                transparent
                opacity={isActive ? 0.9 : 0.5}
              />
            </mesh>
          )
        })}

      {!isTour &&
        rooms.map((room) => (
          <Text
            key={`label-${room.id}`}
            position={[room.x + room.width / 2, 0.03, room.z - room.depth / 2]}
            fontSize={0.15}
            color="#57534e"
            anchorX="center"
            anchorY="middle"
          >
            {room.name}
          </Text>
        ))}

      {!isTour && (
        <group position={[0, 0.01, 0]}>
          {Array.from({ length: Math.ceil(UNIT_W / 0.5) }).map((_, i) => (
            <Line
              key={`gx-${i}`}
              points={[
                [-HALF_W + i * 0.5, 0, -HALF_D],
                [-HALF_W + i * 0.5, 0, HALF_D],
              ]}
              color="#d6d3d1"
              lineWidth={0.5}
              transparent
              opacity={0.3}
            />
          ))}
          {Array.from({ length: Math.ceil(UNIT_D / 0.5) }).map((_, i) => (
            <Line
              key={`gz-${i}`}
              points={[
                [-HALF_W, 0, -HALF_D + i * 0.5],
                [HALF_W, 0, -HALF_D + i * 0.5],
              ]}
              color="#d6d3d1"
              lineWidth={0.5}
              transparent
              opacity={0.3}
            />
          ))}
        </group>
      )}
    </group>
  )
}
