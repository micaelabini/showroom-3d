'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3, Spherical } from 'three'
import { useShowroomStore } from '@/stores/showroom'
import { useUnit } from '@/lib/showroom-context'
import { generateUnitLayout } from '@/lib/layout'

const DEFAULT_POS = new Vector3(0, 0.45, 0)
const DEFAULT_TARGET = new Vector3(0, 0.45, -1.5)

export default function RoomCameraAnimator() {
  const { camera, gl } = useThree()
  const selectedRoom = useShowroomStore((s) => s.selectedRoom)
  const selectedUnit = useShowroomStore((s) => s.selectedUnit)
  const interiorView = useShowroomStore((s) => s.interiorView)
  const viewMode = useShowroomStore((s) => s.viewMode)
  const isTour = viewMode === 'interior' && interiorView === 'tour360'
  const unit = useUnit(selectedUnit)

  const targetPos = useRef(DEFAULT_POS.clone())
  const targetTarget = useRef(DEFAULT_TARGET.clone())
  const spherical = useRef(new Spherical(0.2, Math.PI / 2, 0))
  const isDragging = useRef(false)
  const prevMouse = useRef({ x: 0, y: 0 })
  const offsetVec = useRef(new Vector3())
  const lookAtVec = useRef(new Vector3())

  useEffect(() => {
    if (!isTour || !unit) return

    const rooms = generateUnitLayout(unit.bedrooms, unit.bathrooms)
    const room = selectedRoom ? rooms.find((r) => r.id === selectedRoom) : null

    if (room) {
      const cx = room.x + room.width / 2
      const cz = room.z - room.depth / 2
      targetPos.current.set(cx, 0.45, cz)
      targetTarget.current.set(0, 0.45, 0)
    } else {
      targetPos.current.copy(DEFAULT_POS)
      targetTarget.current.copy(DEFAULT_TARGET)
    }
  }, [selectedRoom, isTour, unit])

  const handlePointerDown = useCallback(
    (e: PointerEvent) => {
      if (!isTour) return
      isDragging.current = true
      prevMouse.current = { x: e.clientX, y: e.clientY }
    },
    [isTour],
  )

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging.current || !isTour) return
      const dx = e.clientX - prevMouse.current.x
      const dy = e.clientY - prevMouse.current.y
      prevMouse.current = { x: e.clientX, y: e.clientY }

      spherical.current.theta -= dx * 0.005
      spherical.current.phi = Math.max(
        0.05,
        Math.min(Math.PI - 0.05, spherical.current.phi - dy * 0.005),
      )
    },
    [isTour],
  )

  const handlePointerUp = useCallback(() => {
    isDragging.current = false
  }, [])

  useEffect(() => {
    if (!isTour) return
    const canvas = gl.domElement
    canvas.style.cursor = 'grab'
    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', handlePointerUp)
    canvas.addEventListener('pointerleave', handlePointerUp)
    return () => {
      canvas.style.cursor = 'default'
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerUp)
      canvas.removeEventListener('pointerleave', handlePointerUp)
    }
  }, [isTour, gl, handlePointerDown, handlePointerMove, handlePointerUp])

  useFrame(() => {
    if (!isTour) return

    camera.position.lerp(targetPos.current, 0.05)

    offsetVec.current.set(
      spherical.current.radius *
        Math.sin(spherical.current.phi) *
        Math.sin(spherical.current.theta),
      spherical.current.radius * Math.cos(spherical.current.phi),
      spherical.current.radius *
        Math.sin(spherical.current.phi) *
        Math.cos(spherical.current.theta),
    )
    lookAtVec.current.copy(camera.position).add(offsetVec.current)
    targetTarget.current.lerp(lookAtVec.current, 0.05)
    camera.lookAt(targetTarget.current)
  })

  return null
}
